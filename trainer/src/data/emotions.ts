export interface EmotionCategory {
  id: string;
  name: string;
  emoji: string;
  emotions: string[];
  sensations: string[];
  keywords: string[];
}

export const emotionCategories: EmotionCategory[] = [
  {
    id: "violence",
    name: "VIOLENCE / INJUSTICE / ACTE ILLÉGAL",
    emoji: "⚡",
    emotions: ["heurté", "indigné", "tiraillé", "révolté", "exaspéré"],
    sensations: [
      "mâchoire crispée",
      "chaleur au visage",
      "poings serrés",
      "sang qui bouillonne mais je me régule",
    ],
    keywords: [
      "heurté",
      "indigné",
      "tiraillé",
      "révolté",
      "exaspéré",
      "choqué",
      "outré",
      "colérique",
    ],
  },
  {
    id: "danger",
    name: "DANGER / URGENCE / INCONNU",
    emoji: "🚨",
    emotions: [
      "vive appréhension",
      "alarmé",
      "angoissé",
      "figé",
      "glacé",
      "tendu",
      "pétrifié",
    ],
    sensations: [
      "souffle court",
      "boule au ventre",
      "rythme cardiaque accéléré",
      "sueurs froides",
      "jambes qui flageoler l'espace d'un instant",
    ],
    keywords: [
      "alarmé",
      "angoissé",
      "figé",
      "glacé",
      "tendu",
      "pétrifié",
      "appréhension",
      "apeuré",
      "effrayé",
      "effrayée",
    ],
  },
  {
    id: "revelation",
    name: "RÉVÉLATION / TRAHISON",
    emoji: "😲",
    emotions: [
      "abasourdi",
      "décontenancé",
      "stupéfait",
      "désarçonné",
      "consterné",
    ],
    sensations: [
      "souffle coupé",
      "mouvement de recul",
      "yeux écarquillés",
      "figé quelques secondes pour assimiler",
    ],
    keywords: [
      "abasourdi",
      "décontenancé",
      "stupéfait",
      "désarçonné",
      "consterné",
      "surpris",
      "sidéré",
      "estomaqué",
      "interdit",
    ],
  },
  {
    id: "detresse",
    name: "DÉTRESSE D'AUTRUI",
    emoji: "💙",
    emotions: [
      "profond désarroi",
      "peine sincère",
      "empathie douloureuse",
      "compassion",
      "vive sollicitude",
    ],
    sensations: [
      "gorge nouée",
      "lourdeur sur les épaules",
      "regard assombri",
      "cœur qui se serre",
    ],
    keywords: [
      "désarroi",
      "peine",
      "empathie",
      "compassion",
      "sollicitude",
      "attristé",
      "ému",
      "touché",
      "bouleversé",
    ],
  },
  {
    id: "malaise",
    name: "MALAISE SOCIAL / GÊNE / TABOU",
    emoji: "😳",
    emotions: [
      "embarrassé",
      "confus",
      "mal à l'aise",
      "tiraillé entre politesse et convictions",
    ],
    sensations: [
      "joues qui rosir",
      "fuite du regard avant de se reprendre",
      "déglutition difficile",
    ],
    keywords: [
      "embarrassé",
      "confus",
      "mal à l'aise",
      "gêné",
      "tiraillé",
      "inconfortable",
    ],
  },
];

export function detectEmotionCategory(input: string): EmotionCategory | null {
  const lower = input.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  for (const cat of emotionCategories) {
    for (const kw of cat.keywords) {
      const kwNorm = kw.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (lower.includes(kwNorm)) return cat;
    }
  }
  return null;
}
