// Quiz "2024-02" — images et indices datés de 2024.
// Pour une nouvelle version : copier ce fichier (ex. 2026-06.js), changer id/folder/version,
// puis ajouter le <script> correspondant dans index.html.
// image : nom de fichier dans images/2024-02/ OU URL complète (images en ligne).
// isAI : true = générée par IA, false = réelle. Le nom de fichier n'est pas utilisé par le lecteur.
window.QUIZZES = window.QUIZZES || [];
window.QUIZZES.push({
  id: "2024-02",
  version: 1,
  date: "2024-02",
  folder: "2024-02",
  title: { fr: "Real or AI — 2024", en: "Real or AI — 2024" },
  note: {
    fr: "Indices datés : à comparer avec des quiz plus récents.",
    en: "Dated cues: compare with newer quizzes."
  },
  questions: [
    {
      id: "faune-grenouille-ia",
      category: { fr: "Faune", en: "Wildlife" },
      image: "faune-grenouille1.jpg",
      isAI: true,
      explain: {
        image: "aiexplain-faune.jpg", // image d'explication unique, à déposer dans images/2024-02/
        text: {
          fr: "Les taches sont simples, rondes et peu variées. Sur une vraie grenouille venimeuse, les motifs sont plus irréguliers et détaillés. Attention : l'image IA est aussi plus saturée, mais la couleur seule ne suffit pas, les vraies grenouilles sont très colorées.",
          en: "The spots are simple, round and not very varied. On a real poison frog, the patterns are more irregular and detailed. Careful: the AI image is also more saturated, but colour alone is not enough, real poison frogs are very colourful too."
        }
      }
    },
    {
      id: "faune-grenouille-reelle",
      category: { fr: "Faune", en: "Wildlife" },
      image: "faune-grenouille.jpg",
      isAI: false,
      explain: {
        text: {
          fr: "Les taches sont irrégulières et détaillées, avec des motifs variés, comme on en voit sur une vraie grenouille venimeuse. Des couleurs vives ne prouvent pas qu'une image est fausse, ni qu'elle est vraie.",
          en: "The spots are irregular and detailed, with varied patterns, as seen on a real poison frog. Vivid colours do not prove that an image is fake, nor that it is real."
        }
      }
    }
  ]
});
