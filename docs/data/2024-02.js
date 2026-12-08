// Quiz "2024-02" — images et indices datés de 2024.
// Pour une nouvelle version : copier ce fichier (ex. 2026-06.js), changer id/folder/version,
// puis ajouter le <script> correspondant dans index.html.
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: "2024-02",
  version: 1,
  date: "2024-02",
  folder: "2024-02",
  title: { fr: "Real or AI — 2024", en: "Real or AI — 2024" },
  note: {
    fr: "Comparatif réel / IA. Indices datés : à comparer avec des quiz plus récents.",
    en: "Real vs AI comparison. Dated cues: compare with newer quizzes."
  },
  questions: [
    {
      id: "faune-grenouilles-01",
      category: { fr: "Faune", en: "Wildlife" },
      type: "compare",
      // Fichiers dans images/2024-02/ — nommés selon la vérité (ai-* / real-*)
      real: "real-faune-01.jpg",
      ai: "ai-faune-01.jpg",
      explain: {
        image: "aiexplain-faune-01.jpg",
        text: {
          fr: "L'image IA est plus saturée, mais la couleur seule ne suffit pas : les vraies grenouilles venimeuses sont aussi très colorées. L'indice qui tient le mieux ici est la complexité du motif : les taches réelles sont irrégulières et variées, celles de l'image IA sont plus simples et plus rondes. Indice daté : il devient de moins en moins fiable.",
          en: "The AI image is more saturated, but colour alone is not enough: real poison frogs are very colourful too. The clue that holds up best here is pattern complexity: real spots are irregular and varied, the AI spots are simpler and rounder. A dated cue: it is becoming less reliable."
        }
      }
    }
  ]
});
