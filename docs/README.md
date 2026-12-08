# Real or AI — quiz (usage local)

Ouvrir `index.html` dans un navigateur. Pas de serveur nécessaire : les données sont chargées par `<script>` (et non par `fetch`), donc ça marche en `file://`.

## Structure

```
docs/
  index.html              le lecteur de quiz (FR / EN)
  data/
    2024-02.js            une version de quiz = un fichier
  images/
    2024-02/              les images de cette version
```

## Nommage des images

Le nom indique la vérité, sans rien d'autre :

- `ai-<sujet>-NN.jpg` : image générée par IA
- `real-<sujet>-NN.jpg` : photo réelle
- `aiexplain-<sujet>-NN.jpg` : image d'explication (pourquoi elle est IA), affichée après la réponse

Le numéro `NN` suit le sujet. Pour un quiz « IA ou pas », une seule image par question.

## Types de question

- `compare` : deux images (`real` et `ai`), l'utilisateur choisit la réelle. L'ordre gauche/droite est tiré au hasard.
- `single` : une image (`image`), `isAI: true|false`, l'utilisateur répond « IA » ou « réelle ».

Exemple `single` :

```js
{
  id: "portrait-01",
  category: { fr: "Personnes", en: "People" },
  type: "single",
  image: "ai-personnes-01.jpg",
  isAI: true,
  explain: { image: "aiexplain-personnes-01.jpg", text: { fr: "…", en: "…" } }
}
```

`explain` est optionnel. Les textes peuvent être `fr` seul : le français sert de repli.

## Faire évoluer

- **Ajouter une question** : ajouter un objet dans `questions` du fichier de la version.
- **Nouvelle version** (images plus récentes) : copier `2024-02.js` en `2026-XX.js`, changer `id`, `folder`, `version`, `date`, ajouter le `<script>` dans `index.html`, et placer les images dans `images/2026-XX/`. Les versions restent côte à côte, ce qui permet de montrer l'évolution de la qualité des images.
- **Mettre à jour une version** : incrémenter `version` pour que le lecteur l'affiche.
