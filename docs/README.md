# Real or AI — quiz (usage local)

Ouvrir `index.html` dans un navigateur. Pas de serveur nécessaire : les données sont chargées par `<script>` (et non par `fetch`), donc ça marche en `file://`.

## Structure

```
docs/
  index.html              le lecteur de quiz (FR / EN)
  data/
    2024-02.js            une version de quiz = un fichier
  images/
    2024-02/              images locales de cette version (facultatif si les images sont en ligne)
```

## Fonctionnement

Deux types de question :

- `compare` : deux images côte à côte (ordre tiré au hasard), on clique sur la photo réelle.
- `single` (par défaut) : une image ou une vidéo, deux boutons « IA » ou « Réelle ».

Après le clic : contour vert ou rouge, verdict « Vrai » ou « Faux », puis l'explication.
Le lecteur ne lit pas le nom du fichier : la vérité vient des champs `real` / `ai` ou `isAI`.

## Images

- **En ligne** : mettre l'URL complète dans `image` (ex. `"https://…/grenouille.jpg"`).
- **En local** : déposer le fichier dans `images/<dossier>/` et mettre seulement son nom dans `image`.
- Convention de nommage suggérée : le fichier IA se termine par `1` (ex. `faune-grenouille1.jpg`), la photo réelle n'a pas de suffixe (ex. `faune-grenouille.jpg`). Ce n'est qu'une convention pour vous, le lecteur ne s'en sert pas.
- L'image d'explication (`explain.image`) est optionnelle, elle s'affiche après la réponse.

## Ajouter une question

Ajouter un objet dans `questions` (ou dans `PAIRS` pour `2024-02.js`) :

```js
// Comparatif
{ id: "chat", category: { fr: "Faune", en: "Wildlife" }, type: "compare",
  real: "chat.jpg", ai: "chat1.jpg",
  explain: { image: "chat-explain.webp", text: { fr: "…", en: "…" } } }

// IA ou pas : image, ou video: "clip.mp4"
{ id: "portrait", category: { fr: "Personnes", en: "People" }, type: "single",
  image: "portrait1.jpg", isAI: true,
  explain: { text: { fr: "…", en: "…" } } }
```

`explain` est optionnel. Ne pas mettre une image explicative montrant les deux photos sur une question `single` : elle donnerait la réponse de l'autre.
`perGame: 20` sur un quiz limite chaque partie à 20 questions tirées au hasard.

Si seul le français est écrit, il sert de repli pour l'anglais.

## Nouvelle version (évolution dans le temps)

Copier `2024-02.js` en `2026-XX.js`, changer `id`, `folder`, `version` et `date`, ajouter le `<script>` correspondant dans `index.html` (après celui de 2024-02), puis remplir les questions avec les nouvelles images. Les versions restent côte à côte dans le menu déroulant, ce qui permet de comparer la qualité des images d'une année à l'autre. Pour corriger une version existante, incrémenter `version`.

## Quiz importés en local

```
python3 tools/import_local.py --limit 20
```

Télécharge des exemples de Sightengine (images et vidéos), realorai.dev et hfarid.org dans `docs/local/`. Ce dossier est ignoré par git : usage personnel uniquement, ces médias ne nous appartiennent pas. Sans lui, le lecteur affiche seulement les quiz du dépôt.
