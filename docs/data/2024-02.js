// Quiz "2024-02" — images et indices issus de l'article Britannica Education (févr. 2024),
// reformulés. Chaque paire d'images donne une question comparative : trouver la photo réelle.
// image : nom de fichier dans images/2024-02/ OU URL complète.
// Convention de nommage : fichier IA = suffixe "-1" ; photo réelle = sans suffixe.
// Pour une nouvelle version : copier ce fichier (ex. 2026-06.js), changer id/folder/version,
// puis ajouter le <script> correspondant dans index.html.
window.QUIZZES = window.QUIZZES || [];

// Accolades : gardent les const propres à ce fichier, pour pouvoir le copier sans conflit.
{
const PREFIX = "be-blog-quiz-real-or-ai-";
const EXPLAIN = "be-blog-real-or-ai-comparison-";

const PAIRS = [
  {
    id: "frog", category: { fr: "Faune et nature", en: "Wildlife and nature" },
    ai: PREFIX + "frog-1-ai.jpg", real: PREFIX + "frog-real.jpg", explain: EXPLAIN + "frog-aiexplain.webp",
    text: {
      fr: "Les couleurs vives ne suffisent pas : les grenouilles venimeuses sont naturellement très colorées. L'indice utile est la complexité du motif. Sur la vraie grenouille, les taches sont détaillées et variées ; sur l'image IA, elles sont plus simples et plus rondes.",
      en: "Bright colours are not enough: poison frogs are naturally very colourful. The useful clue is pattern complexity. On the real frog the spots are detailed and varied; on the AI image they are simpler and rounder."
    }
  },
  {
    id: "titanic", category: { fr: "Événements historiques", en: "Historical events" },
    ai: PREFIX + "titanic-1-ai.jpg", real: PREFIX + "titanic-real.jpg", explain: "blog-real-or-ai-titanic-aiexplain.webp",
    text: {
      fr: "Le vrai Titanic avait deux mâts et quatre cheminées ; l'image IA n'a que trois cheminées et ajoute plusieurs mâts à l'avant. L'éclairage est aussi incohérent : des rayons de soleil réapparaissent au milieu du navire alors que le soleil est derrière. Une recherche en ligne suffit à le vérifier. À noter : la vraie photo a elle aussi été retouchée, le reflet orangé sur l'eau n'est pas d'époque.",
      en: "The real Titanic had two masts and four funnels; the AI image has only three funnels and adds several masts at the bow. The lighting is also inconsistent: sun rays reappear in the middle of the ship while the sun is behind it. A quick online search settles it. Note that the real photo was retouched too: the orange glow on the water is not original."
    }
  },
  {
    id: "students", category: { fr: "Personnes", en: "People" },
    ai: PREFIX + "students-activity-1-ai.jpg", real: PREFIX + "students-activity-real.jpg", explain: EXPLAIN + "kids-activity-aiexplain.webp",
    text: {
      fr: "C'est une erreur classique de l'IA avec les personnes : bras et mains mal placés, parfois absents, ou qui ne correspondent pas à l'enfant auquel ils sont rattachés. Regardez chaque bras et chaque main.",
      en: "This is a classic AI error with people: arms and hands misplaced, sometimes missing, or not matching the child they belong to. Check every arm and every hand."
    }
  },
  {
    id: "mt-fuji", category: { fr: "Lieux emblématiques", en: "Landmarks" },
    ai: PREFIX + "mt-fuji-1-ai.jpg", real: PREFIX + "mt-fuji-real.jpg", explain: EXPLAIN.replace("comparison", "compairson") + "mt-fuji-aiexplain.webp",
    text: {
      fr: "Les deux images sont très belles, et les reflets dans l'eau semblent justes. Le bon indice est le détail de la végétation : les branches et les feuilles sont plus riches sur la vraie photo. L'IA ajoute souvent des arbres là où il n'y en a pas, et simplifie les bords.",
      en: "Both images are beautiful and the reflections look right. The better clue is vegetation detail: branches and leaves are richer in the real photo. AI often adds trees where there are none and simplifies the edges."
    }
  },
  {
    id: "shuttle", category: { fr: "Exploration spatiale", en: "Space exploration" },
    ai: PREFIX + "shuttle-1-ai.jpg", real: PREFIX + "shuttle-real.jpg", explain: EXPLAIN + "shuttle-explain.webp",
    text: {
      fr: "Les nuages sont convaincants des deux côtés. Zoomez sur la navette : le modèle IA est plus simpliste, avec moins de détails dans les lignes, les creux et les ombres.",
      en: "The clouds look convincing on both sides. Zoom in on the shuttle: the AI model is simpler, with less detail in its lines, recesses and shading."
    }
  },
  {
    id: "hong-kong", category: { fr: "Géographie", en: "Geography" },
    ai: PREFIX + "hong-kong-1-ai.jpg", real: PREFIX + "hong-kong-real.jpg", explain: EXPLAIN + "hong-kong-explain.webp",
    text: {
      fr: "Les deux photos ont un éclairage soigné, mais les montagnes et les bâtiments ne collent pas à la réalité de Hong Kong : sur l'image IA, les hauteurs des montagnes sont peu variées et celles des immeubles sont fausses. Si vous ne connaissez pas la ville, une recherche rapide permet de trancher.",
      en: "Both photos have careful lighting, but the mountains and buildings do not match the reality of Hong Kong: on the AI image the mountain heights are not varied enough and the building heights are wrong. If you don't know the city, a quick search settles it."
    }
  },
  {
    id: "northern-lights", category: { fr: "Phénomènes naturels", en: "Natural phenomena" },
    ai: PREFIX + "northern-lights-1-ai.jpg", real: PREFIX + "northern-lights-real.jpg", explain: EXPLAIN.replace("comparison", "compairson") + "aurora-borealis-explain.webp",
    text: {
      fr: "Regardez le reflet dans l'eau : sur la vraie photo, il correspond exactement aux formes et aux directions des lumières. Sur l'image IA, des teintes roses et vertes incohérentes apparaissent dans le reflet.",
      en: "Look at the reflection in the water: in the real photo it matches the lights exactly, in their shapes and directions. In the AI image, inconsistent pink and green tones appear in the reflection."
    }
  },
  {
    id: "pangolin", category: { fr: "Espèces menacées", en: "Endangered species" },
    ai: PREFIX + "pangolin-1-ai.jpg", real: PREFIX + "pangolin-real.jpg", explain: EXPLAIN + "pangolin-explain.webp",
    text: {
      fr: "Les détails (écailles, petits poils) sont bien rendus des deux côtés. Ce qui trahit l'IA, c'est le regard et l'expression, et les proportions (taille du visage, des membres). Pour un animal peu connu, c'est plus difficile : comparez avec des photos fiables.",
      en: "Details (scales, fine hairs) are well rendered on both sides. What gives AI away is the eyes and expression, and the proportions (size of the face and limbs). For an animal you don't know well, it is harder: compare with reliable photos."
    }
  },
  {
    id: "papyrus", category: { fr: "Histoire mondiale", en: "World history" },
    ai: PREFIX + "papyrus-1.jpg", real: PREFIX + "papyrus.jpg", explain: EXPLAIN + "papyrus.webp",
    text: {
      fr: "Les deux papyrus semblent usés, comme il se doit. Sur l'image IA, les personnages sont mal dessinés : des mains manquent, des bras se terminent dans le vide. Les hiéroglyphes, eux, ne sont pas de vrais symboles égyptiens.",
      en: "Both papyri look worn, as they should. On the AI image the figures are badly drawn: hands are missing and arms end in mid-air. The hieroglyphs are not real Egyptian symbols."
    }
  },
  {
    id: "suffragettes", category: { fr: "Figures et événements influents", en: "Influential events and figures" },
    ai: PREFIX + "suffragettes-1.jpg", real: PREFIX + "suffragettes.jpg", explain: "blog-real-or-ai-comparison-suffrage.webp",
    text: {
      fr: "Dans l'image IA, les visages sont légèrement flous ou trop symétriques, les cheveux manquent de finesse, et les lettres des pancartes sont brouillées ou sans sens. Vérifiez aussi le contexte : vêtements, décor et style photo doivent correspondre à l'époque.",
      en: "On the AI image the faces are slightly blurred or overly symmetrical, the hair lacks fine detail, and the letters on the signs are jumbled or meaningless. Also check the context: clothing, setting and photo style should match the period."
    }
  }
];

const QUESTIONS = PAIRS.map((p) => ({
  id: p.id, category: p.category, type: "compare", real: p.real, ai: p.ai,
  explain: { image: p.explain, text: p.text }
}));

window.QUIZZES.push({
  id: "2024-02",
  version: 1,
  date: "2024-02",
  folder: "2024-02",
  title: { fr: "Real or AI — 2024", en: "Real or AI — 2024" },
  note: {
    fr: "Indices datés de 2024 : à comparer avec des quiz plus récents.",
    en: "Cues dated 2024: compare with newer quizzes."
  },
  questions: QUESTIONS
});
}
