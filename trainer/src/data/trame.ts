export interface TrameStep {
  number: number;
  title: string;
  points: string;
  duration: string;
  template: string;
  tip: string;
  color: string;
}

export const trameSteps: TrameStep[] = [
  {
    number: 1,
    title: "REFORMULATION",
    points: "0,5 pt",
    duration: "30 sec",
    template: "\"À la lecture de cet énoncé, je réalise que je me trouve dans une situation où [résumé très bref au présent].\"",
    tip: "Reformuler au présent sans relire mot pour mot.",
    color: "#6366f1",
  },
  {
    number: 2,
    title: "ÉMOTIONS",
    points: "1,5 pts",
    duration: "30 sec",
    template: "\"Face à cet événement, je suis d'emblée [Émotion 1] par [Raison 1], tout en éprouvant [Émotion 2] quant à [Raison 2]. Physiquement, je sens d'ailleurs [Symptôme physique].\"",
    tip: "2 émotions distinctes + 1 sensation physique. C'est LA partie où le jury décroche s'il sent du faux.",
    color: "#ec4899",
  },
  {
    number: 3,
    title: "COMPRÉHENSION / RECHERCHE ACTIVE",
    points: "2 pts",
    duration: "1 min 30",
    template: "\"Cependant, pour me prémunir de tout biais d'ancrage et dépasser les préjugés, je m'interdis le moindre jugement hâtif. J'émets l'hypothèse que cette situation dissimule en réalité [hypothèse de fond]. Afin de vérifier cette piste en toute objectivité, j'adopte une posture d'ouverture et j'initie un dialogue bienveillant avec [Protagoniste].\"",
    tip: "Mots-clés : \"biais d'ancrage\", \"jugement hâtif\", \"posture d'ouverture\", \"dialogue bienveillant\".",
    color: "#10b981",
  },
  {
    number: 4,
    title: "DÉCISIONS ALTERNATIVES",
    points: "1,5 pts",
    duration: "45 sec",
    template: "Balance bénéfice/risque au présent :\n• Pire cas si je n'agis pas : [conséquence dramatique]\n• Meilleur cas si je n'agis pas : [résolution miracle improbable]\n• Pire cas si j'agis : [risque de braquer la personne]\n• Meilleur cas si j'agis : [résolution sécurisée]",
    tip: "Les 4 cases doivent être énoncées rapidement.",
    color: "#f59e0b",
  },
  {
    number: 5,
    title: "DÉCISION GAGNANTE",
    points: "0,5 pt",
    duration: "15 sec",
    template: "\"Je décide donc d'agir car c'est la voie la plus lucide et mutuellement bénéfique pour résoudre la situation.\"",
    tip: "Tranche net. Pas d'hésitation.",
    color: "#ef4444",
  },
  {
    number: 6,
    title: "INTERVENTION : MODALITÉS PRATIQUES",
    points: "1 pt",
    duration: "1 min 30",
    template: "\"Je déploie donc mon intervention immédiatement et avec assertivité. Concrètement, ma première action consiste à [Action].\n• Si la réponse est OUI : [conséquence positive].\n• Si la réponse est NON : je respecte son libre-arbitre mais j'alerte les secours pour ne pas la mettre en danger. Dans un second temps, je m'assure de l'intervention de [Le professionnel/L'Association] pour garantir un soutien pérenne.\"",
    tip: "Toujours envisager le OUI et le NON. Toujours déléguer à un professionnel ensuite.",
    color: "#3b82f6",
  },
  {
    number: 7,
    title: "CONCLUSION",
    points: "—",
    duration: "Temps restant",
    template: "\"En conclusion, je suis sincèrement soulagé que mon intervention ait porté ses fruits. Cette situation exigeante m'a demandé beaucoup de maîtrise, mais je suis fier d'avoir su garder mon sang-froid pour [résumé des solutions].\"",
    tip: "Boucler avec une émotion positive (soulagement, fierté maîtrisée).",
    color: "#8b5cf6",
  },
];

export const hypothesesFamilles = [
  {
    id: "psycho",
    emoji: "🧠",
    title: "FAMILLE 1 : LES CAUSES PSYCHOLOGIQUES",
    subtitle: "La détresse mentale",
    items: [
      { name: "L'épuisement extrême (Burn-out)", desc: "Écrasée par charge de travail, sur point de craquer nerveusement" },
      { name: "Le deuil non résolu", desc: "Perte d'un proche récente, agressivité = expression du deuil" },
      { name: "La phobie paralysante", desc: "Foules, hôpital, sang → fuite ou énervement pour masquer attaque panique" },
      { name: "Syndrome de l'imposteur", desc: "Acte illégal (triche) car terrorisée de perdre amour/estime proches" },
      { name: "La surcharge cognitive", desc: "Erreurs graves ou isolement car accumulation trop de problèmes simultanés" },
    ],
  },
  {
    id: "medical",
    emoji: "🩺",
    title: "FAMILLE 2 : LES CAUSES MÉDICALES",
    subtitle: "Très valorisé par le jury !",
    items: [
      { name: "Le handicap invisible", desc: "Maladie chronique invalidante (endométriose, hernie, sclérose) honte d'avouer" },
      { name: "L'addiction cachée", desc: "Alcool, drogues, médicaments, jeux → moteur des vols, agressivité, dettes" },
      { name: "Effet secondaire traitement", desc: "Comportement erratique car nouveau traitement lourd ou oublié" },
      { name: "Le déni de maladie", desc: "Refuse voir évidence symptômes par terreur du diagnostic → agressif vers corps médical" },
      { name: "La douleur chronique non prise en charge", desc: "Irritabilité et manque empathie = souffrance physique constante" },
    ],
  },
  {
    id: "social",
    emoji: "🏚️",
    title: "FAMILLE 3 : LES CAUSES SOCIALES ET FINANCIÈRES",
    subtitle: "",
    items: [
      { name: "La précarité absolue", desc: "Pas à manger, dort voiture, menace expulsion → vol par instinct survie" },
      { name: "Le surendettement", desc: "Prise à la gorge par crédits, n'ose pas parler par fierté, accepte jobs illégaux" },
      { name: "L'illettrisme ou fracture numérique", desc: "Agressive au guichet pour cacher honte de ne pas lire/écrire/utiliser smartphone" },
      { name: "L'isolement social extrême", desc: "Vient urgences ou crée conflits juste pour interaction humaine" },
      { name: "L'angoisse inavouée de l'avenir", desc: "Sabote propres études/carrière par peur panique indépendance/travail" },
    ],
  },
  {
    id: "relationnel",
    emoji: "🔗",
    title: "FAMILLE 4 : LES CAUSES RELATIONNELLES",
    subtitle: "Le poids des autres",
    items: [
      { name: "Le statut d'Aidant Familial (Joker en Or)", desc: "Sacrifie santé et sommeil, s'occupe seule la nuit d'un parent malade/frère handicapé" },
      { name: "L'emprise et violences", desc: "Conjugales/intrafamiliales → obéit à règles strictes, terrorisée par conjoint" },
      { name: "Le secret de famille (Tabou)", desc: "Vit avec lourd secret qui la ronge (double vie parents, orientation cachée)" },
      { name: "Le transfert émotionnel (Effet goutte d'eau)", desc: "Te hurle dessus pour un stylo qui tombe mais en réalité rupture traumatisante 1h avant" },
      { name: "La variabilité socioculturelle", desc: "Refus de soin ou attitude fermée liés uniquement à bagage culturel/croyances différentes" },
    ],
  },
  {
    id: "menaces",
    emoji: "⚔️",
    title: "FAMILLE 5 : LES MENACES EXTÉRIEURES",
    subtitle: "",
    items: [
      { name: "Le harcèlement", desc: "Scolaire, cyber ou pro → humiliations quotidiennes qui détruisent à petit feu" },
      { name: "Le chantage ou racket", desc: "Commet délits car on menace dévoiler photos intimes ou on extorque argent" },
      { name: "Mauvaises fréquentations / Effet de groupe", desc: "Acte délictueux uniquement pour intégration ou pression pairs" },
    ],
  },
];
