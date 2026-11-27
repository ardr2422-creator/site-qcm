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
 *   6. Karl Marx rendait visite à sa fille Jenny Longuet, installée en 1881
 *      au 11, boulevard Thiers ; elle est morte à Argenteuil en 1883.
 *   7. Édouard Manet, « Argenteuil » (1874), musée des Beaux-Arts de Tournai.
 *   8. Georges Braque est né à Argenteuil le 13 mai 1882 (Britannica, Larousse).
 *   9. Sainte Tunique, offerte selon la tradition par Charlemagne vers 800,
 *      conservée à la basilique Saint-Denys.
 *  10. Le chemin de fer arrive à Argenteuil le 28 avril 1851.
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
  {
    id: 6,
    text: "Auteur du « Capital », ce penseur allemand venait rendre visite à sa fille Jenny, installée à Argenteuil en 1881. Qui est-il ?",
    options: [
      { id: "karl-marx", label: "Karl Marx", correct: true },
      { id: "friedrich-engels", label: "Friedrich Engels" },
      { id: "friedrich-nietzsche", label: "Friedrich Nietzsche" },
      { id: "heinrich-heine", label: "Heinrich Heine" },
    ],
    anecdote:
      "Jenny Longuet, la fille de Karl Marx, habitait boulevard Thiers avec son mari et ses enfants. Elle est morte à Argenteuil en 1883.",
  },
  {
    id: 7,
    text: "Pendant l'été 1874, ce peintre rejoint son ami Monet et peint un grand tableau intitulé tout simplement « Argenteuil ». Qui est-il ?",
    options: [
      { id: "edouard-manet", label: "Édouard Manet", correct: true },
      { id: "paul-cezanne", label: "Paul Cézanne" },
      { id: "edgar-degas", label: "Edgar Degas" },
      { id: "camille-pissarro", label: "Camille Pissarro" },
    ],
    anecdote:
      "Le tableau « Argenteuil » de Manet, qui montre un couple au bord de la Seine, est aujourd'hui exposé au musée des Beaux-Arts de Tournai, en Belgique.",
  },
  {
    id: 8,
    text: "Je suis né à Argenteuil en 1882. Peintre, j'ai inventé le cubisme avec Pablo Picasso. Qui suis-je ?",
    options: [
      { id: "georges-braque", label: "Georges Braque", correct: true },
      { id: "henri-matisse", label: "Henri Matisse" },
      { id: "fernand-leger", label: "Fernand Léger" },
      { id: "raoul-dufy", label: "Raoul Dufy" },
    ],
    anecdote:
      "Georges Braque est né à Argenteuil le 13 mai 1882. Sa famille est ensuite partie vivre au Havre, où il a passé son enfance.",
  },
  {
    id: 9,
    text: "Selon la tradition, l'empereur Charlemagne m'aurait offerte à l'abbaye d'Argenteuil vers l'an 800. Aujourd'hui encore, des pèlerins viennent du monde entier pour me voir. Que suis-je ?",
    options: [
      { id: "sainte-tunique", label: "La Sainte Tunique", correct: true },
      { id: "sainte-couronne", label: "La Sainte Couronne" },
      { id: "saint-suaire", label: "Le Saint Suaire" },
      { id: "saint-calice", label: "Le Saint Calice" },
    ],
    anecdote:
      "La Sainte Tunique est conservée à la basilique Saint-Denys. Lors de son ostension de 2016, plus de 200 000 pèlerins sont venus la voir.",
  },
  {
    id: 10,
    text: "En quelle année le chemin de fer est-il arrivé à Argenteuil, mettant la ville à quelques minutes de Paris ?",
    options: [
      { id: "annee-1851", label: "En 1851", correct: true },
      { id: "annee-1789", label: "En 1789" },
      { id: "annee-1900", label: "En 1900" },
      { id: "annee-1937", label: "En 1937" },
    ],
    anecdote:
      "La ligne a été ouverte le 28 avril 1851. Le train a fait d'Argenteuil un lieu de promenade très prisé des Parisiens… et des peintres impressionnistes.",
  },
];

assertQuestionsAreValid(questions, "data/questions-histoire.ts");
