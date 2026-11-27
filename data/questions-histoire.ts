/**
 * ─────────────────────────────────────────────────────────────────────────
 *  QUIZ 2 — HISTOIRE D'ARGENTEUIL
 * ─────────────────────────────────────────────────────────────────────────
 *  Même mode d'emploi que data/questions.ts (identifiants, bonne réponse,
 *  anecdote). Les questions vont du Moyen Âge au XIXe siècle.
 *
 *  Sources des bonnes réponses :
 *   1. Sainte Tunique, offerte selon la tradition par Charlemagne vers 800,
 *      conservée à la basilique Saint-Denys (diocèse, ville d'Argenteuil).
 *   2. Abbaye Notre-Dame, l'une des plus importantes d'Île-de-France au
 *      Moyen Âge (guide touristique de la ville d'Argenteuil).
 *   3. Héloïse, prieure du monastère d'Argenteuil au XIIe siècle (Universalis).
 *   4. La vigne : Argenteuil compte parmi les grands vignobles d'Île-de-France
 *      au XVIIIe siècle (préfecture de région, ville d'Argenteuil).
 *   5. Le chemin de fer Paris–Argenteuil, ouvert le 28 avril 1851.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { assertQuestionsAreValid, type QuizQuestion } from "./questions.ts";

export const questions: QuizQuestion[] = [
  {
    id: 1,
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
    id: 2,
    text: "Au Moyen Âge, j'étais l'une des plus importantes abbayes d'Île-de-France, et c'est autour de moi que la ville s'est développée. Quel est mon nom ?",
    options: [
      { id: "abbaye-notre-dame", label: "L'abbaye Notre-Dame", correct: true },
      { id: "abbaye-royaumont", label: "L'abbaye de Royaumont" },
      { id: "abbaye-cluny", label: "L'abbaye de Cluny" },
      { id: "abbaye-fontevraud", label: "L'abbaye de Fontevraud" },
    ],
    anecdote:
      "L'abbaye Notre-Dame d'Argenteuil a été fondée au VIIe siècle. Ses moines ont aussi beaucoup développé la vigne autour de la ville.",
  },
  {
    id: 3,
    text: "Au XIIe siècle, je suis devenue prieure du monastère d'Argenteuil. Mes lettres d'amour échangées avec le philosophe Abélard sont restées célèbres. Qui suis-je ?",
    options: [
      { id: "heloise", label: "Héloïse", correct: true },
      { id: "blanche-castille", label: "Blanche de Castille" },
      { id: "christine-pizan", label: "Christine de Pizan" },
      { id: "alienor-aquitaine", label: "Aliénor d'Aquitaine" },
    ],
    anecdote:
      "Héloïse avait été élevée au monastère d'Argenteuil avant d'en devenir la prieure. Ses lettres avec Abélard sont parmi les plus célèbres du Moyen Âge.",
  },
  {
    id: 4,
    text: "Au XVIIIe siècle, je couvrais une grande partie des coteaux d'Argenteuil, au point d'en faire l'un des plus grands centres de production de la région. Que suis-je ?",
    options: [
      { id: "vigne", label: "La vigne", correct: true },
      { id: "ble", label: "Le blé" },
      { id: "houblon", label: "Le houblon" },
      { id: "lavande", label: "La lavande" },
    ],
    anecdote:
      "Le vin d'Argenteuil se buvait jusque dans les guinguettes parisiennes. Le vignoble a ensuite disparu au XIXe siècle, avec les maladies de la vigne et l'urbanisation.",
  },
  {
    id: 5,
    text: "En quelle année le chemin de fer est-il arrivé à Argenteuil, mettant la ville à quelques minutes de Paris ?",
    options: [
      { id: "annee-1851", label: "En 1851", correct: true },
      { id: "annee-1789", label: "En 1789" },
      { id: "annee-1900", label: "En 1900" },
      { id: "annee-1937", label: "En 1937" },
    ],
    anecdote:
      "La ligne a été ouverte le 28 avril 1851. Le train a fait d'Argenteuil un lieu de promenade et de loisirs très prisé des Parisiens… et des peintres.",
  },
];

assertQuestionsAreValid(questions, "data/questions-histoire.ts");
