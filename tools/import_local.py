#!/usr/bin/env python3
"""Importe des exemples de quiz tiers dans docs/local/, pour un usage strictement personnel.

docs/local/ est ignoré par git : ces médias appartiennent à leurs auteurs, ne les publiez pas.

    python3 tools/import_local.py               # 20 exemples par source
    python3 tools/import_local.py --limit 50    # davantage
    python3 tools/import_local.py --only hfarid # une seule source

Aucune dépendance hors bibliothèque standard. Relancer ne retélécharge pas l'existant.
"""
import argparse
import json
import re
import time
import urllib.request
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urljoin

OUT = Path(__file__).resolve().parent.parent / "docs" / "local"
SE = "https://s3.eu-west-1.amazonaws.com/static.sightengine.com/ai-or-not"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), r.headers.get("Last-Modified")


def page(url):
    return get(url)[0].decode("utf-8", "replace")


def spread(items, n):
    """n éléments répartis sur toute la liste, toujours les mêmes d'une exécution à l'autre."""
    return items if n >= len(items) else [items[i * len(items) // n] for i in range(n)]


def pair(id_, real, ai):
    return {"id": id_, "type": "compare", "real": real, "ai": ai}


def sightengine_data(url):
    m = re.search(r"let images = (\[.*?\]);", page(url), re.S)
    return json.loads(m.group(1)) if m else []


def sightengine_images(url, n):
    data = sorted(sightengine_data(url), key=lambda d: d["id"])
    out = []
    for d in spread(data, n):
        side = {d[s]["type"]: SE + d[s]["path"] for s in ("left", "right")}
        out.append(pair(str(d["id"]), side["real"], side["ai"]))
    return out


def sightengine_videos(url, n):
    data = sorted(sightengine_data(url), key=lambda d: d["id"])
    out = []
    for kind in ("ai", "real"):  # autant de vidéos IA que de vraies
        for d in spread([d for d in data if d["type"] == kind], n // 2):
            out.append({"id": str(d["id"]), "type": "single", "video": SE + d["path"], "isAI": kind == "ai"})
    return out


def realorai(url, n):
    bundle = re.search(r'src="(/assets/index-[^"]+\.js)"', page(url)).group(1)
    found = re.findall(r'\{id:\d+,real:"([^"]+)",ai:"([^"]+)"\}', page(urljoin(url, bundle)))
    return [pair(str(i + 1), r, a) for i, (r, a) in spread(list(enumerate(found)), n)]


def hfarid(url, n):
    out = []
    for i, (path, alt) in enumerate(re.findall(r'<img src="(images/[^"]+)" alt="([^"]+)"', page(url)), 1):
        q = {"id": str(i), "type": "single", "image": urljoin(url, path), "isAI": alt != "Real"}
        if q["isAI"]:  # le site indique la famille de générateur
            tech = {"AI GAN": "GAN", "AI Diffusion": "diffusion"}.get(alt, alt)
            q["explain"] = {"text": {"fr": f"Visage synthétique, type de générateur : {tech}.",
                                     "en": f"Synthetic face, generator type: {tech}."}}
        out.append(q)
    return out  # 24 visages en tout : pris en entier


SOURCES = {
    "sightengine-images": (sightengine_images, "https://sightengine.com/which-image-is-ai",
                           "Sightengine — images", "Sightengine — images", "Images", "Images"),
    "sightengine-videos": (sightengine_videos, "https://sightengine.com/ai-or-not-video",
                           "Sightengine — vidéos", "Sightengine — videos", "Vidéos", "Videos"),
    "realorai": (realorai, "https://realorai.dev/",
                 "realorai.dev — images", "realorai.dev — images", "Images", "Images"),
    "hfarid": (hfarid, "https://hfarid.org/misc/AIorNotQuiz/",
               "Hany Farid — visages", "Hany Farid — faces", "Visages", "Faces"),
}


def download(name, questions):
    """Télécharge les médias, remplace les URL par des noms locaux ; renvoie (questions, dates)."""
    folder = OUT / name
    folder.mkdir(parents=True, exist_ok=True)
    seen_path = folder / "dates.json"
    seen = json.loads(seen_path.read_text()) if seen_path.exists() else {}
    kept = []
    for q in questions:
        try:
            for key in ("real", "ai", "image", "video"):
                if key not in q:
                    continue
                kind = key if key in ("real", "ai") else ("ai" if q["isAI"] else "real")
                url = q[key]
                file = f"{kind}-{int(q['id']):04d}{Path(url).suffix}"
                if file not in seen or not (folder / file).exists():
                    body, modified = get(url)
                    (folder / file).write_bytes(body)
                    seen[file] = parsedate_to_datetime(modified).strftime("%Y-%m") if modified else ""
                    time.sleep(0.2)
                q[key] = file
            kept.append(q)
        except OSError as e:
            print(f"  ignoré {q['id']} : {e}")
    seen_path.write_text(json.dumps(seen, indent=1))
    return kept, sorted({d for d in seen.values() if d})


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--limit", type=int, default=20, help="questions par source (défaut : 20)")
    ap.add_argument("--only", choices=SOURCES, help="une seule source")
    args = ap.parse_args()

    OUT.mkdir(parents=True, exist_ok=True)
    for name, (extract, url, fr, en, cat_fr, cat_en) in SOURCES.items():
        if args.only and name != args.only:
            continue
        print(name)
        try:
            questions, dates = download(name, extract(url, args.limit))
        except (OSError, AttributeError, KeyError, ValueError) as e:
            print(f"  échec, le site a peut-être changé : {e!r}")
            continue
        if not questions:
            print("  aucune question trouvée, le site a peut-être changé")
            continue
        for q in questions:
            q["category"] = {"fr": cat_fr, "en": cat_en}
        quiz = {
            "id": name, "version": 1, "base": f"local/{name}", "source": url, "perGame": 20,
            # Date de mise en ligne du fichier, pas de génération de l'image.
            # hfarid : date du serveur, sans rapport avec l'âge des visages (GAN), donc omise.
            "date": " → ".join(dict.fromkeys([dates[0], dates[-1]])) if dates and name != "hfarid" else "",
            "title": {"fr": fr, "en": en},
            "note": {"fr": "Usage personnel, ne pas publier", "en": "Personal use, do not publish"},
            "questions": questions,
        }
        (OUT / name / "quiz.json").write_text(json.dumps(quiz, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"  {len(questions)} questions")

    quizzes = [json.loads(p.read_text(encoding="utf-8")) for n in SOURCES if (p := OUT / n / "quiz.json").exists()]
    (OUT / "quizzes.js").write_text(
        "window.QUIZZES = window.QUIZZES || [];\nwindow.QUIZZES.push(..."
        + json.dumps(quizzes, ensure_ascii=False, indent=1) + ");\n", encoding="utf-8")


if __name__ == "__main__":
    main()
