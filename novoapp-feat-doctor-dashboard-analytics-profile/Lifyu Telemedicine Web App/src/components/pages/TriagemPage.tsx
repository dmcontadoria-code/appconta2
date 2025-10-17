import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Stethoscope,
  Calendar,
} from "lucide-react";

type TriagemPageProps = {
  onNavigate: (page: string) => void;
};

type Question = {
  id: number;
  question: string;
  options: string[];
};

export function TriagemPage({ onNavigate }: TriagemPageProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [symptoms, setSymptoms] = useState("");
  const [showResults, setShowResults] = useState(false);

  const questions: Question[] = [
    {
      id: 1,
      question: "Há quanto tempo você está sentindo esses sintomas?",
      options: [
        "Menos de 24 horas",
        "1-3 dias",
        "4-7 dias",
        "Mais de 1 semana",
      ],
    },
    {
      id: 2,
      question: "Como você classificaria a intensidade dos seus sintomas?",
      options: ["Leve", "Moderado", "Intenso", "Muito intenso"],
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
    },
  ];

  const totalSteps = questions.length + 2; // +2 for initial and results
  const progress = ((step + 1) / totalSteps) * 100;

  const handleAnswer = (questionId: number, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNext = () => {
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    if (step === 0) return symptoms.trim().length > 0;
    if (step > 0 && step <= questions.length) {
      return answers[questions[step - 1].id] !== undefined;
    }
    return true;
  };

  const getRecommendation = () => {
    const intensity = answers[2];
    const fever = answers[3];

    if (
      intensity === "Muito intenso" ||
      fever === "Sim, acima de 39°C"
    ) {
      return {
        level: "urgent",
        title: "Recomendamos Atendimento Urgente",
        description:
          "Com base nos seus sintomas, sugerimos buscar atendimento médico imediato.",
        icon: AlertCircle,
        color: "text-[#EF4444]",
        bgColor: "bg-[#EF4444]/10",
      };
    } else if (intensity === "Intenso" || fever === "Sim, entre 37.8°C e 39°C") {
      return {
        level: "consult",
        title: "Consulta Médica Recomendada",
        description:
          "Seus sintomas indicam que você deve consultar um médico nas próximas 24-48 horas.",
        icon: Stethoscope,
        color: "text-[#F59E0B]",
        bgColor: "bg-[#F59E0B]/10",
      };
    } else {
      return {
        level: "monitor",
        title: "Monitoramento e Cuidados",
        description:
          "Seus sintomas parecem leves. Continue monitorando e cuide-se. Se piorarem, consulte um médico.",
        icon: CheckCircle2,
        color: "text-[#34D399]",
        bgColor: "bg-[#34D399]/10",
      };
    }
  };

  if (showResults) {
    const recommendation = getRecommendation();
    const RecommendationIcon = recommendation.icon;

    return (
      <div className="min-h-screen bg-background pb-24 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Card className="border-border">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div
                  className={`w-20 h-20 rounded-full ${recommendation.bgColor} flex items-center justify-center mx-auto mb-6`}
                >
                  <RecommendationIcon
                    className={`w-10 h-10 ${recommendation.color}`}
                  />
                </div>
                <h1 className="mb-2">{recommendation.title}</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {recommendation.description}
                </p>
              </div>

              {/* Symptom Summary */}
              <Card className="mb-6 border-border">
                <CardHeader>
                  <CardTitle>Resumo dos Sintomas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label>Sintomas relatados:</Label>
                    <p className="text-muted-foreground mt-1">{symptoms}</p>
                  </div>
                  {questions.map((q, index) => (
                    <div key={q.id}>
                      <Label>{q.question}</Label>
                      <p className="text-muted-foreground mt-1">
                        {answers[q.id] || "Não respondido"}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recommendations */}
              <div className="space-y-4">
                <h3>Próximos Passos</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {recommendation.level !== "monitor" && (
                    <Card className="border-[#3B82F6] hover:shadow-lg transition-all cursor-pointer">
                      <CardContent
                        className="p-6 text-center"
                        onClick={() => onNavigate("doctors")}
                      >
                        <Calendar className="w-8 h-8 text-[#3B82F6] mx-auto mb-3" />
                        <h4>Agendar Consulta</h4>
                        <p className="text-muted-foreground mt-2">
                          Encontre um médico especializado
                        </p>
                      </CardContent>
                    </Card>
                  )}
                  <Card className="border-[#34D399] hover:shadow-lg transition-all cursor-pointer">
                    <CardContent
                      className="p-6 text-center"
                      onClick={() => onNavigate("chat")}
                    >
                      <Activity className="w-8 h-8 text-[#34D399] mx-auto mb-3" />
                      <h4>Falar com IA</h4>
                      <p className="text-muted-foreground mt-2">
                        Tire dúvidas sobre seus sintomas
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setStep(0);
                    setAnswers({});
                    setSymptoms("");
                    setShowResults(false);
                  }}
                >
                  Nova Triagem
                </Button>
                <Button className="flex-1" onClick={() => onNavigate("doctors")}>
                  Buscar Médicos
                </Button>
              </div>

              {/* Disclaimer */}
              <Card className="mt-6 border-[#F59E0B]">
                <CardContent className="p-4">
                  <div className="flex gap-2">
                    <AlertCircle className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[#F59E0B] mb-1">Aviso Importante</h4>
                      <p className="text-muted-foreground">
                        Esta triagem é apenas orientativa e não substitui avaliação
                        médica profissional. Em emergências, ligue 192 ou vá ao
                        hospital mais próximo.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1>Triagem de Sintomas</h1>
          <p className="text-muted-foreground">
            Responda algumas perguntas para obter uma avaliação inicial
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground">
              Passo {step + 1} de {totalSteps - 1}
            </span>
            <span className="text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="border-border">
          <CardContent className="p-8">
            {step === 0 ? (
              <div className="space-y-6">
                <div>
                  <h2>Descreva seus sintomas</h2>
                  <p className="text-muted-foreground mt-2">
                    Conte-nos o que você está sentindo para que possamos ajudá-lo
                    melhor
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="symptoms">Sintomas</Label>
                  <Textarea
                    id="symptoms"
                    placeholder="Ex: Dor de cabeça, febre, tosse seca..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    rows={6}
                    className="resize-none"
                  />
                  <p className="text-muted-foreground">
                    Seja o mais específico possível
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <Badge
                    variant="secondary"
                    className="bg-[#3B82F6]/10 text-[#3B82F6] mb-4"
                  >
                    Pergunta {step} de {questions.length}
                  </Badge>
                  <h2>{questions[step - 1].question}</h2>
                </div>
                <RadioGroup
                  value={answers[questions[step - 1].id] || ""}
                  onValueChange={(value) =>
                    handleAnswer(questions[step - 1].id, value)
                  }
                  className="space-y-3"
                >
                  {questions[step - 1].options.map((option, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:bg-muted transition-colors cursor-pointer"
                    >
                      <RadioGroupItem value={option} id={`option-${index}`} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={step === 0}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Anterior
          </Button>
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 gap-2"
          >
            {step === questions.length ? "Ver Resultado" : "Próximo"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
