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

- Une question = une image, deux boutons : « IA » ou « Réelle ».
- Après le clic : l'image est entourée en vert (bonne réponse) ou en rouge (mauvaise), le verdict « Vrai » ou « Faux » s'affiche, puis l'explication.
- Le lecteur ne lit pas le nom du fichier : la vérité vient de `isAI` dans le JSON.

## Images

- **En ligne** : mettre l'URL complète dans `image` (ex. `"https://…/grenouille.jpg"`).
- **En local** : déposer le fichier dans `images/<dossier>/` et mettre seulement son nom dans `image`.
- Convention de nommage suggérée : le fichier IA se termine par `1` (ex. `faune-grenouille1.jpg`), la photo réelle n'a pas de suffixe (ex. `faune-grenouille.jpg`). Ce n'est qu'une convention pour vous, le lecteur ne s'en sert pas.
- L'image d'explication (`explain.image`) est optionnelle, elle s'affiche après la réponse.

## Ajouter une question

Ajouter un objet dans `questions` du fichier de la version :

```js
{
  id: "portrait-01",
  category: { fr: "Personnes", en: "People" },
  image: "portrait-01.jpg",     // ou une URL complète
  isAI: true,                   // true = IA, false = réelle
  explain: {                    // optionnel
    image: "aiexplain-portrait.jpg",   // optionnel
    text: { fr: "…", en: "…" }
  }
}
```

Si seul le français est écrit, il sert de repli pour l'anglais.

## Nouvelle version (évolution dans le temps)

Copier `2024-02.js` en `2026-XX.js`, changer `id`, `folder`, `version` et `date`, ajouter le `<script>` correspondant dans `index.html` (après celui de 2024-02), puis remplir les questions avec les nouvelles images. Les versions restent côte à côte dans le menu déroulant, ce qui permet de comparer la qualité des images d'une année à l'autre. Pour corriger une version existante, incrémenter `version`.
