/**
 * ─────────────────────────────────────────────────────────────────────────
 *  QUIZ 3 — ORGEMONT : histoire, culture et vie du quartier
 * ─────────────────────────────────────────────────────────────────────────
 *  Même mode d'emploi que data/questions.ts.
 *
 *  Sources : région Île-de-France (aménagement de la butte, gypse, A15,
 *  40 hectares), plaquette « Buttes d'Orgemont » (cultures, guinguettes),
 *  ville d'Argenteuil (parcours patrimoine : cité-jardin, cité Joliot-Curie ;
 *  sentier de 3,5 km au départ de la maison de quartier), presse locale
 *  (moulin devenu restaurant, vue sur Paris).
 * ─────────────────────────────────────────────────────────────────────────
 */

import { assertQuestionsAreValid, type QuizQuestion } from "./questions.ts";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    text: "Bien avant les immeubles, dès le Moyen Âge, à quoi servaient les pentes de la butte d'Orgemont ?",
    options: [
      { id: "fruits-legumes", label: "À cultiver des fruits et des légumes", correct: true },
      { id: "moutons", label: "À élever des moutons" },
      { id: "charbon", label: "À extraire du charbon" },
      { id: "coton", label: "À cultiver du coton" },
    ],
    anecdote:
      "Vergers et cultures maraîchères couvraient la butte : on y cultivait de quoi nourrir Argenteuil et les marchés parisiens.",
  },
  {
    id: 2,
    text: "Pendant longtemps, on a creusé des carrières dans la butte pour en extraire une roche blanche. Laquelle ?",
    options: [
      { id: "gypse", label: "Le gypse", correct: true },
      { id: "granit", label: "Le granit" },
      { id: "ardoise", label: "L'ardoise" },
      { id: "marbre", label: "Le marbre" },
    ],
    anecdote:
      "Le gypse, une fois cuit et broyé, donne le plâtre. On dit que Paris a été en partie construite avec le plâtre des buttes du Parisis.",
  },
  {
    id: 3,
    text: "Avant la guerre de 1914, les Parisiens montaient le dimanche sur la butte pour danser, boire un verre et manger au grand air. Dans quels établissements ?",
    options: [
      { id: "guinguettes", label: "Les guinguettes", correct: true },
      { id: "casinos", label: "Les casinos" },
      { id: "hippodromes", label: "Les hippodromes" },
      { id: "cinemas", label: "Les cinémas en plein air" },
    ],
    anecdote:
      "L'époque des guinguettes a fait la réputation de la butte. La Première Guerre mondiale a mis fin à ces sorties du dimanche.",
  },
  {
    id: 4,
    text: "Au sommet de la butte, un monument domine le quartier. Ancien lieu de fête, il est aujourd'hui un restaurant. Lequel ?",
    options: [
      { id: "moulin-orgemont", label: "Le moulin d'Orgemont", correct: true },
      { id: "chateau-orgemont", label: "Le château d'Orgemont" },
      { id: "fort-cormeilles", label: "Le fort de Cormeilles" },
      { id: "phare-orgemont", label: "Le phare d'Orgemont" },
    ],
    anecdote:
      "Le moulin a été ravagé par un incendie en 1999, puis restauré en 2001 tel qu'il était au XIXe siècle.",
  },
  {
    id: 5,
    text: "Par beau temps, depuis le haut de la butte, quel célèbre monument parisien peut-on apercevoir ?",
    options: [
      { id: "tour-eiffel", label: "La tour Eiffel", correct: true },
      { id: "mont-saint-michel", label: "Le Mont-Saint-Michel" },
      { id: "chateau-versailles", label: "Le château de Versailles" },
      { id: "cathedrale-chartres", label: "La cathédrale de Chartres" },
    ],
    anecdote:
      "La butte offre l'un des plus beaux panoramas sur Paris de tout le Val-d'Oise.",
  },
  {
    id: 6,
    text: "Construite dans la seconde moitié du XXe siècle, une autoroute longe la butte et a marqué la fin des carrières. Laquelle ?",
    options: [
      { id: "a15", label: "L'A15", correct: true },
      { id: "a1", label: "L'A1" },
      { id: "a13", label: "L'A13" },
      { id: "a6", label: "L'A6" },
    ],
    anecdote:
      "Après la construction de l'A15, l'exploitation des carrières a été peu à peu abandonnée, puis les anciennes carrières ont été remblayées.",
  },
  {
    id: 7,
    text: "Les anciennes carrières sont devenues un grand espace de promenade pour les habitants. Quelle surface environ ?",
    options: [
      { id: "40-hectares", label: "Environ 40 hectares", correct: true },
      { id: "4-hectares", label: "Environ 4 hectares" },
      { id: "400-hectares", label: "Environ 400 hectares" },
      { id: "1-hectare", label: "Environ 1 hectare" },
    ],
    anecdote:
      "La Ville et l'Agence des espaces verts d'Île-de-France ont aménagé la butte : 40 hectares, c'est environ 55 terrains de football !",
  },
  {
    id: 8,
    text: "Le parcours patrimoine de la ville fait découvrir à Orgemont une cité construite avec des maisons et des jardins. Comment appelle-t-on ce type de cité ?",
    options: [
      { id: "cite-jardin", label: "Une cité-jardin", correct: true },
      { id: "cite-dortoir", label: "Une cité-dortoir" },
      { id: "cite-universitaire", label: "Une cité universitaire" },
      { id: "cite-ouvriere-mines", label: "Une cité minière" },
    ],
    anecdote:
      "Les cités-jardins voulaient offrir aux familles ouvrières un logement sain, avec de la verdure et un petit jardin.",
  },
  {
    id: 9,
    text: "Une cité d'Orgemont porte le nom d'un couple de scientifiques, prix Nobel de chimie en 1935. Lequel ?",
    options: [
      { id: "joliot-curie", label: "Frédéric et Irène Joliot-Curie", correct: true },
      { id: "pierre-marie-curie", label: "Pierre et Marie Curie" },
      { id: "lumiere", label: "Auguste et Louis Lumière" },
      { id: "montgolfier", label: "Joseph et Étienne de Montgolfier" },
    ],
    anecdote:
      "Irène, fille de Pierre et Marie Curie, a reçu le prix Nobel de chimie 1935 avec son mari Frédéric Joliot, pour la découverte de la radioactivité artificielle.",
  },
  {
    id: 10,
    text: "Au départ de la maison de quartier d'Orgemont, un sentier de randonnée parcourt la butte. Quelle est sa longueur environ ?",
    options: [
      { id: "3-5-km", label: "Environ 3,5 km", correct: true },
      { id: "500-m", label: "Environ 500 m" },
      { id: "15-km", label: "Environ 15 km" },
      { id: "35-km", label: "Environ 35 km" },
    ],
    anecdote:
      "Comptez environ 2 h 30 de balade, entre nature, panneaux d'histoire et vue sur Paris.",
  },
];

assertQuestionsAreValid(questions, "data/questions-orgemont.ts");
