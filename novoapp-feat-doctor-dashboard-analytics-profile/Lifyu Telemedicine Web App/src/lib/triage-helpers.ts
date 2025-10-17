export type Question = {
  id: number;
  question: string;
  options: string[];
  category: string;
};

export const TRIAGE_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Há quanto tempo você está sentindo esses sintomas?",
    options: [
      "Menos de 24 horas",
      "1-3 dias",
      "4-7 dias",
      "Mais de 1 semana",
    ],
    category: "duration",
  },
  {
    id: 2,
    question: "Como você classificaria a intensidade dos seus sintomas?",
    options: ["Leve", "Moderado", "Intenso", "Muito intenso"],
    category: "intensity",
  },
  {
    id: 3,
    question: "Você tem febre?",
    options: [
      "Não",
      "Sim, até 37.8°C",
      "Sim, entre 37.8°C e 39°C",
      "Sim, acima de 39°C",
    ],
    category: "fever",
  },
  {
    id: 4,
    question: "Você tem alguma condição de saúde pré-existente?",
    options: [
      "Não",
      "Sim, diabetes",
      "Sim, hipertensão",
      "Sim, outras condições",
    ],
    category: "preexisting",
  },
];

export type RecommendationLevel = "urgent" | "consult" | "monitor";

export type Recommendation = {
  level: RecommendationLevel;
  title: string;
  description: string;
  color: string;
  bgColor: string;
  urgencyBadge: string;
  specialties: string[];
};

export function getRecommendation(answers: { [key: number]: string }): Recommendation {
  const intensity = answers[2];
  const fever = answers[3];

  // TODO: Replace with real AI service call
  // This is placeholder logic for determining urgency
  if (
    intensity === "Muito intenso" ||
    fever === "Sim, acima de 39°C"
  ) {
    return {
      level: "urgent",
      title: "Recomendamos Atendimento Urgente",
      description:
        "Com base nos seus sintomas, sugerimos buscar atendimento médico imediato.",
      color: "text-[#EF4444]",
      bgColor: "bg-[#EF4444]/10",
      urgencyBadge: "Alta prioridade",
      specialties: ["Clínico Geral", "Pronto Socorro"],
    };
  } else if (intensity === "Intenso" || fever === "Sim, entre 37.8°C e 39°C") {
    return {
      level: "consult",
      title: "Consulta Médica Recomendada",
      description:
        "Seus sintomas indicam que você deve consultar um médico nas próximas 24-48 horas.",
      color: "text-[#F59E0B]",
      bgColor: "bg-[#F59E0B]/10",
      urgencyBadge: "Média prioridade",
      specialties: ["Clínico Geral", "Medicina Interna"],
    };
  } else {
    return {
      level: "monitor",
      title: "Monitoramento e Cuidados",
      description:
        "Seus sintomas parecem leves. Continue monitorando e cuide-se. Se piorarem, consulte um médico.",
      color: "text-[#34D399]",
      bgColor: "bg-[#34D399]/10",
      urgencyBadge: "Baixa prioridade",
      specialties: ["Telemedicina", "Clínico Geral"],
    };
  }
}

export function extractSymptomTags(symptomsText: string): string[] {
  // TODO: Replace with NLP/AI service for better symptom extraction
  // This is a simple keyword extraction placeholder
  const commonSymptoms = [
    "febre",
    "tosse",
    "dor de cabeça",
    "náusea",
    "vômito",
    "diarreia",
    "fadiga",
    "dor",
    "cansaço",
    "falta de ar",
    "tontura",
    "fraqueza",
    "mal-estar",
  ];

  const lowerText = symptomsText.toLowerCase();
  const foundSymptoms = commonSymptoms.filter((symptom) =>
    lowerText.includes(symptom)
  );

  return foundSymptoms.length > 0 ? foundSymptoms : ["sintomas relatados"];
}
