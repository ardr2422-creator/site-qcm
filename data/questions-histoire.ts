/**
 * ─────────────────────────────────────────────────────────────────────────
 *  QUIZ 2 — HISTOIRE D'ARGENTEUIL : les noms de nos rues
 * ─────────────────────────────────────────────────────────────────────────
 *  Même mode d'emploi que data/questions.ts (identifiants, bonne réponse,
 *  anecdote). Chaque question part d'un nom de rue ou d'un personnage.
 *
 *  Sources des bonnes réponses :
 *   1. Boulevard Héloïse : Héloïse, prieure du monastère d'Argenteuil vers
 *      1118 (Universalis ; notice de toponymie du boulevard).
 *   2. Avenue Gabriel-Péri : député d'Argenteuil élu en 1932, réélu en 1936,
 *      fusillé au Mont-Valérien le 15 décembre 1941.
 *   3. Rue Paul-Vaillant-Couturier : ancienne Grande-Rue ; écrivain,
 *      journaliste, cofondateur du Parti communiste (1892-1937).
 *   4. Claude Monet a vécu à Argenteuil de 1871 à 1878.
 *   5. Monet habitait au 21, boulevard Saint-Denis (1874-1878), aujourd'hui
 *      boulevard Karl-Marx (documents patrimoine de la ville).
 * ─────────────────────────────────────────────────────────────────────────
 */

import { assertQuestionsAreValid, type QuizQuestion } from "./questions.ts";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    text: "Un grand boulevard du centre-ville porte mon nom. Au XIIe siècle, j'ai été prieure du monastère d'Argenteuil, et mes lettres d'amour avec le philosophe Abélard sont restées célèbres. Qui suis-je ?",
    options: [
      { id: "heloise", label: "Héloïse", correct: true },
      { id: "blanche-castille", label: "Blanche de Castille" },
      { id: "christine-pizan", label: "Christine de Pizan" },
      { id: "alienor-aquitaine", label: "Aliénor d'Aquitaine" },
    ],
    anecdote:
      "Le boulevard Héloïse a été tracé au XIXe siècle sur un ancien bras de la Seine, comblé lors de la démolition des remparts.",
  },
  {
    id: 2,
    text: "Une avenue d'Argenteuil porte mon nom. J'ai été élu député d'Argenteuil en 1932, puis fusillé par les nazis au Mont-Valérien en 1941. Qui suis-je ?",
    options: [
      { id: "gabriel-peri", label: "Gabriel Péri", correct: true },
      { id: "jean-jaures", label: "Jean Jaurès" },
      { id: "jean-moulin", label: "Jean Moulin" },
      { id: "pierre-brossolette", label: "Pierre Brossolette" },
    ],
    anecdote:
      "Journaliste et député, Gabriel Péri a été arrêté en mai 1941 puis exécuté comme otage le 15 décembre 1941. De nombreuses villes de France lui rendent hommage.",
  },
  {
    id: 3,
    text: "La rue qui porte mon nom s'appelait autrefois la Grande-Rue. Écrivain et journaliste, j'ai participé à la fondation du Parti communiste français. Qui suis-je ?",
    options: [
      {
        id: "paul-vaillant-couturier",
        label: "Paul Vaillant-Couturier",
        correct: true,
      },
      { id: "emile-zola", label: "Émile Zola" },
      { id: "victor-hugo", label: "Victor Hugo" },
      { id: "louis-aragon", label: "Louis Aragon" },
    ],
    anecdote:
      "Paul Vaillant-Couturier (1892-1937) a aussi été rédacteur en chef du journal L'Humanité. La rue a également porté le nom de rue d'Enghien.",
  },
  {
    id: 4,
    text: "Peintre impressionniste, j'ai vécu à Argenteuil de 1871 à 1878 et j'y ai peint des dizaines de tableaux des bords de Seine. Qui suis-je ?",
    options: [
      { id: "claude-monet", label: "Claude Monet", correct: true },
      { id: "auguste-renoir", label: "Auguste Renoir" },
      { id: "alfred-sisley", label: "Alfred Sisley" },
      { id: "gustave-caillebotte", label: "Gustave Caillebotte" },
    ],
    anecdote:
      "Renoir, Sisley et Caillebotte sont eux aussi venus peindre à Argenteuil, souvent aux côtés de Monet : la ville est l'un des berceaux de l'impressionnisme.",
  },
  {
    id: 5,
    text: "De 1874 à 1878, Claude Monet a habité au 21, boulevard Saint-Denis. Quel nom ce boulevard porte-t-il aujourd'hui ?",
    options: [
      { id: "bd-karl-marx", label: "Le boulevard Karl-Marx", correct: true },
      { id: "bd-heloise", label: "Le boulevard Héloïse" },
      { id: "bd-jean-jaures", label: "Le boulevard Jean-Jaurès" },
      { id: "bd-victor-hugo", label: "Le boulevard Victor-Hugo" },
    ],
    anecdote:
      "C'est dans le jardin de cette maison que Monet a peint plusieurs toiles célèbres de sa famille, sa femme Camille et son fils Jean.",
  },
];

assertQuestionsAreValid(questions, "data/questions-histoire.ts");
