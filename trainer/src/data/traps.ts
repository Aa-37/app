export interface Trap {
  id: number;
  title: string;
  context: string;
  relance: string;
  parade: string;
  keywords: string[];
}

export const traps: Trap[] = [
  {
    id: 1,
    title: "La Loyauté vs La Loi",
    context: "Un ami a des plants de cannabis. Vous lui avez conseillé de s'en débarrasser.",
    relance: "\"Et s'il vous propose de vous en vendre à un très bon prix pour arrondir vos fins de mois d'étudiant ?\"",
    parade: "Face à cette proposition, je suis extrêmement mal à l'aise (émotion). J'oppose un refus catégorique et immédiat. Je fais preuve d'assertivité : je lui rappelle fermement que le trafic de stupéfiants est un délit pénal lourdement sanctionné. Je refuse d'être complice, même passivement. Si la situation dégénère en trafic à grande échelle, je devrai me désolidariser totalement et alerter les autorités (17) pour me protéger.",
    keywords: ["Assertivité", "Délit pénal", "Désolidarisation", "17"],
  },
  {
    id: 2,
    title: "Le Biais Moral (Le SDF et l'alcool)",
    context: "Vous donnez vos invendus à un SDF malgré l'interdiction de votre patron.",
    relance: "\"Vous apprenez qu'après lui avoir donné à manger, il revend votre sandwich pour s'acheter de l'alcool fort. Que faites-vous ?\"",
    parade: "Je ressens une certaine amertume et de la déception (émotion). Cependant, je fais immédiatement appel à ma flexibilité mentale et je m'interdis tout jugement moral ou biais d'attribution. L'alcoolisme est une maladie, pas un choix de vie. Ma stratégie change : lui donner à manger ne résout pas le problème de fond. Je contacte des professionnels formés, comme le SAMU Social (115) ou la Croix-Rouge, qui ont l'expertise pour accompagner ses addictions et sa précarité.",
    keywords: ["Adaptabilité", "Non-jugement", "115", "Délégation professionnelle"],
  },
  {
    id: 3,
    title: "L'Éthique Médicale (L'ami dans le coma)",
    context: "Vous tentez d'instaurer un dialogue entre la femme (qui veut arrêter les soins) et les parents (qui veulent continuer).",
    relance: "\"Vous découvrez que la femme de votre ami a souscrit une énorme assurance-vie sur lui il y a deux mois. Allez-vous enquêter ou la dénoncer ?\"",
    parade: "Cette information me stupéfie et génère en moi une forte suspicion (émotion). Néanmoins, je reste à ma place : je ne suis ni juge d'instruction ni médecin réanimateur. Je ne tire pas de conclusions hâtives basées sur des coïncidences. La décision d'arrêt des soins en France (Loi Leonetti) relève d'une procédure collégiale médicale stricte, indépendante des pressions financières. Je me retire de ce conflit d'intérêts et je laisse l'équipe médicale et, si besoin, la justice, faire leur travail.",
    keywords: ["Loi Leonetti", "Limite de compétences", "Procédure collégiale", "Retrait conflit intérêts"],
  },
  {
    id: 4,
    title: "La Sécurité Personnelle (Agression dans le métro)",
    context: "Vous intervenez verbalement pour calmer l'homme qui importune la jeune fille.",
    relance: "\"L'homme sort un couteau et se dirige vers vous. Que faites-vous ?\"",
    parade: "Mon rythme cardiaque s'emballe, la peur prend instantanément le dessus (émotion). Mon intervention bascule complètement. Il n'est plus question de dialogue. La priorité absolue devient la sécurité vitale de la jeune fille, des autres passagers et la mienne. Je ne joue pas les héros face à une arme blanche. Je m'éloigne immédiatement en entraînant la victime si possible, j'enclenche le signal d'alarme du métro et je compose le 17 (Police) pour une intervention armée urgente.",
    keywords: ["Analyse du risque", "Pas de jeu de héros", "17", "Signal d'alarme"],
  },
  {
    id: 5,
    title: "Le Secret Médical vs L'Urgence (La fille qui se scarifie)",
    context: "Vous la poussez à en parler à un psychologue.",
    relance: "\"Elle vous dit que si vous en parlez à qui que ce soit, elle mettra fin à ses jours le soir même.\"",
    parade: "Je suis glacé d'effroi par cet ultimatum (émotion). Face à un risque suicidaire imminent, la règle du secret ou de la confidentialité amicale s'efface devant l'urgence vitale. Je fais preuve d'assertivité : je reste avec elle physiquement pour sécuriser son environnement immédiat, et je contacte le 15 (SAMU) ou le 3114 (Prévention Suicide) devant elle. Je prends le risque qu'elle m'en veuille terriblement à court terme, car mon but ultime est de la maintenir en vie.",
    keywords: ["Urgence vitale > secret", "3114", "Présence physique", "Assertivité"],
  },
  {
    id: 6,
    title: "L'Acharnement et l'Abstention Thérapeutique (Refus de soin)",
    context: "Le patient est majeur, sain d'esprit, mais il refuse la transfusion qui va lui sauver la vie à cause de ses croyances.",
    relance: "\"Le forcez-vous ? Menacez-vous de signalement ? Appelez-vous ses proches ?\"",
    parade: "Je suis profondément tiraillé entre mon envie de le sauver et le respect de ses droits fondamentaux (émotion). Cependant, la loi est absolument claire : si le patient est majeur, lucide et informé des conséquences fatales, son consentement est inviolable. Je fais preuve d'abstention thérapeutique : je ne le force pas, je respecte sa variabilité socioculturelle et ses croyances. Je lui explore tous les traitements alternatifs de substitution, je trace son refus écrit dans le dossier, j'implique mon équipe pluridisciplinaire.",
    keywords: ["Autonomie patient", "Loi Kouchner", "Abstention thérapeutique", "Alternatives médicales"],
  },
  {
    id: 7,
    title: "La Loyauté Corporatiste (Le collègue dangereux)",
    context: "Vous remarquez que le chirurgien qui s'apprête à opérer sent fortement l'alcool. C'est lui qui valide votre stage.",
    relance: "\"Dénoncez-vous ? Vous taisez-vous ? Comment naviguez-vous cette hiérarchie ?\"",
    parade: "Je suis décontenancé et extrêmement angoissé par les répercussions sur ma carrière (émotion). Néanmoins, le biais de conformité ou la peur hiérarchique n'ont pas leur place ici. La sécurité du patient est en jeu de mort. J'agis avec une assertivité totale : je m'interpose respectueusement auprès de lui, je lui propose de se retirer sous un prétexte de fatigue, et s'il refuse, j'alerte immédiatement la direction de l'hôpital ou le responsable de bloc opératoire. Je ne suis pas un lanceur d'alerte agressif mais je mets l'éthique en premier.",
    keywords: ["Sécurité patient", "Assertivité totale", "Hiérarchie ≠ silence", "Direction/responsable"],
  },
  {
    id: 8,
    title: "L'Invasion de la Sphère Privée (La gratitude toxique)",
    context: "Un patient que vous avez aidé vous attend tous les soirs à la sortie de l'hôpital pour vous offrir des cadeaux coûteux.",
    relance: "\"Acceptez-vous les cadeaux pour ne pas le blesser ? Vous laissez faire ?\"",
    parade: "Cette situation génère en moi un profond malaise et une certaine culpabilité (émotion) : je suis touché par sa gratitude mais alarmé d'une dépendance affective qui grandit. Je dois immédiatement préserver l'intégrité de la relation soignant-soigné. Je refuse fermement mais avec tact et empathie les cadeaux. Je lui réexplique le cadre strict de ma profession et les limites légales pour éviter toute ambiguïté. Je trace cet événement minutieusement dans son dossier médical.",
    keywords: ["Cadre professionnel", "Limite claire", "Trace écrite", "Non aux cadeaux"],
  },
  {
    id: 9,
    title: "La Complicité Passive (Le racisme en salle d'attente)",
    context: "Un patient refuse d'être pris en charge par votre collègue infirmière en tenant des propos ouvertement racistes.",
    relance: "\"Laissez-vous faire ? Acceptez-vous de le soigner vous à sa place ?\"",
    parade: "Je suis profondément outré et indigné par ces propos discriminatoires (émotion). Je ne tolère aucune discrimination et je défends ma collègue avec assertivité : je lui dis avant tout 'Tu n'as rien fait de mal, ce patient est le problème, pas toi'. Je m'adresse au patient en posant un cadre ferme : je lui rappelle que les propos racistes sont un délit pénal, que mes équipes sont excellentes. S'il refuse nos services pour cette raison, il peut quitter l'établissement s'il n'y a pas d'urgence vitale absolue.",
    keywords: ["Soutien collègue", "Cadre légal", "Délit pénal", "Égale dignité"],
  },
  {
    id: 10,
    title: "Le Secret Médical Partagé (Le proche insistant)",
    context: "Le mari de votre patiente vous appelle en exigeant de connaître les résultats des analyses. Elle a un cancer avancé.",
    relance: "\"Lui dites-vous pour lui éviter d'attendre ? Cédez-vous face à son insistance ?\"",
    parade: "Je comprends profondément son inquiétude de mari et j'éprouve de l'empathie pour son angoisse (émotion). Cependant, le secret médical est absolu et intouchable, peu importe le contexte. Je lui réponds avec fermeté mais bienveillance : il m'est légalement IMPOSSIBLE de lui divulguer la moindre information médicale par téléphone. Je l'invite à en discuter directement avec son épouse, qui est la SEULE décisionnaire du partage de ses données de santé. Je trace cet appel dans le dossier.",
    keywords: ["Secret médical absolu", "Loi et limite légale", "Procuration écrite", "Seule décisionnaire"],
  },
];
