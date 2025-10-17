import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Clock,
  Thermometer,
  Heart,
} from "lucide-react";
import { TRIAGE_QUESTIONS, getRecommendation, extractSymptomTags } from "../../lib/triage-helpers";
import type { Question } from "../../lib/triage-helpers";

type TriagemPageProps = {
  onNavigate: (page: string) => void;
};

export function TriagemPage({ onNavigate }: TriagemPageProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [symptoms, setSymptoms] = useState("");
  const [showResults, setShowResults] = useState(false);

  const questions = TRIAGE_QUESTIONS;
  const totalSteps = questions.length + 1; // +1 for initial symptoms step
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

  const getRecommendationIcon = (level: string) => {
    switch (level) {
      case "urgent":
        return AlertCircle;
      case "consult":
        return Stethoscope;
      default:
        return CheckCircle2;
    }
  };

  if (showResults) {
    // TODO: Replace with actual AI service integration for smarter recommendations
    const recommendation = getRecommendation(answers);
    const RecommendationIcon = getRecommendationIcon(recommendation.level);
    const symptomTags = extractSymptomTags(symptoms);

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-background pb-24 md:pb-8"
      >
        <div className="max-w-4xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-border shadow-lg">
              <CardContent className="p-6 md:p-8">
                {/* Result Header */}
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-center mb-8"
                >
                  <div
                    className={`w-20 h-20 rounded-full ${recommendation.bgColor} flex items-center justify-center mx-auto mb-6 shadow-lg`}
                  >
                    <RecommendationIcon
                      className={`w-10 h-10 ${recommendation.color}`}
                    />
                  </div>
                  <Badge className={`${recommendation.bgColor} ${recommendation.color} mb-3 px-3 py-1`}>
                    {recommendation.urgencyBadge}
                  </Badge>
                  <h1 className="text-3xl font-bold mb-3">{recommendation.title}</h1>
                  <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    {recommendation.description}
                  </p>
                </motion.div>

                {/* Symptom Tags & Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="mb-6 border-border bg-gradient-to-br from-background to-muted/20">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="w-5 h-5 text-[#3B82F6]" />
                        Resumo da Triagem
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Symptom Tags */}
                      <div>
                        <Label className="text-sm font-semibold mb-2 flex items-center gap-2">
                          <Heart className="w-4 h-4" />
                          Sintomas identificados:
                        </Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {symptomTags.map((tag, index) => (
                            <Badge 
                              key={index}
                              variant="secondary"
                              className="bg-[#3B82F6]/10 text-[#3B82F6] capitalize"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 italic">
                          {symptoms}
                        </p>
                      </div>
                      
                      {/* Question Answers */}
                      <div className="grid gap-3 pt-2">
                        {questions.map((q) => (
                          <div key={q.id} className="flex items-start gap-3 p-3 rounded-lg bg-background/50">
                            <div className="mt-0.5">
                              {q.category === "duration" && <Clock className="w-4 h-4 text-muted-foreground" />}
                              {q.category === "intensity" && <Activity className="w-4 h-4 text-muted-foreground" />}
                              {q.category === "fever" && <Thermometer className="w-4 h-4 text-muted-foreground" />}
                              {q.category === "preexisting" && <Heart className="w-4 h-4 text-muted-foreground" />}
                            </div>
                            <div className="flex-1">
                              <Label className="text-xs text-muted-foreground">{q.question}</Label>
                              <p className="text-sm font-medium mt-0.5">
                                {answers[q.id] || "Não respondido"}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Recommended Specialties */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-6"
                >
                  <Card className="border-[#34D399]/20 bg-[#34D399]/5">
                    <CardContent className="p-4">
                      <Label className="text-sm font-semibold mb-2 flex items-center gap-2">
                        <Stethoscope className="w-4 h-4" />
                        Especialidades recomendadas:
                      </Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {recommendation.specialties.map((specialty, index) => (
                          <Badge 
                            key={index}
                            className="bg-[#34D399]/20 text-[#34D399] border-[#34D399]/30"
                          >
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Next Steps CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-semibold">Próximos Passos</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {recommendation.level !== "monitor" && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Card className="border-[#3B82F6] hover:shadow-lg transition-all cursor-pointer h-full">
                          <CardContent
                            className="p-6 text-center"
                            onClick={() => onNavigate("doctors")}
                          >
                            <Calendar className="w-8 h-8 text-[#3B82F6] mx-auto mb-3" />
                            <h4 className="font-semibold mb-2">Consultar médico agora</h4>
                            <p className="text-sm text-muted-foreground">
                              Encontre um médico especializado
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card className="border-[#34D399] hover:shadow-lg transition-all cursor-pointer h-full">
                        <CardContent
                          className="p-6 text-center"
                          onClick={() => onNavigate("chat")}
                        >
                          <Activity className="w-8 h-8 text-[#34D399] mx-auto mb-3" />
                          <h4 className="font-semibold mb-2">Falar com IA</h4>
                          <p className="text-sm text-muted-foreground">
                            Tire dúvidas sobre seus sintomas
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-3 mt-8"
                >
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
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Nova Triagem
                  </Button>
                  <Button 
                    className="flex-1 bg-gradient-to-r from-[#3B82F6] to-[#34D399] hover:from-[#3B82F6]/90 hover:to-[#34D399]/90" 
                    onClick={() => onNavigate("doctors")}
                  >
                    Buscar Médicos
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>

                {/* Disclaimer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <Card className="mt-6 border-[#F59E0B] bg-[#F59E0B]/5">
                    <CardContent className="p-4">
                      <div className="flex gap-2">
                        <AlertCircle className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-[#F59E0B] mb-1 font-semibold">Aviso Importante</h4>
                          <p className="text-sm text-muted-foreground">
                            Esta triagem é apenas orientativa e não substitui avaliação
                            médica profissional. Em emergências, ligue 192 ou vá ao
                            hospital mais próximo.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#34D399] mb-4 shadow-lg">
            <Stethoscope className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Triagem de Sintomas</h1>
          <p className="text-muted-foreground text-lg">
            Responda algumas perguntas para obter uma avaliação inicial
          </p>
        </motion.div>

        {/* Enhanced Progress */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Card className="border-border bg-gradient-to-r from-background to-muted/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">
                  Passo {step + 1} de {totalSteps}
                </span>
                <Badge variant="secondary" className="bg-[#3B82F6]/10 text-[#3B82F6]">
                  {Math.round(progress)}%
                </Badge>
              </div>
              <Progress value={progress} className="h-3" />
            </CardContent>
          </Card>
        </motion.div>

        {/* Animated Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-border shadow-lg">
              <CardContent className="p-6 md:p-8">
                {step === 0 ? (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Descreva seus sintomas</h2>
                      <p className="text-muted-foreground">
                        Conte-nos o que você está sentindo para que possamos ajudá-lo
                        melhor
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="symptoms" className="text-base font-semibold">
                        Sintomas
                      </Label>
                      <Textarea
                        id="symptoms"
                        placeholder="Ex: Dor de cabeça, febre, tosse seca..."
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                        rows={6}
                        className="resize-none"
                      />
                      <p className="text-sm text-muted-foreground">
                        Seja o mais específico possível sobre localização, intensidade e duração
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
                      <h2 className="text-2xl font-bold">{questions[step - 1].question}</h2>
                    </div>
                    <RadioGroup
                      value={answers[questions[step - 1].id] || ""}
                      onValueChange={(value) =>
                        handleAnswer(questions[step - 1].id, value)
                      }
                      className="space-y-3"
                    >
                      {questions[step - 1].options.map((option, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div
                            className={`flex items-center space-x-3 p-4 rounded-xl border transition-all cursor-pointer ${
                              answers[questions[step - 1].id] === option
                                ? "border-[#3B82F6] bg-[#3B82F6]/5 shadow-sm"
                                : "border-border hover:bg-muted"
                            }`}
                          >
                            <RadioGroupItem value={option} id={`option-${index}`} />
                            <Label
                              htmlFor={`option-${index}`}
                              className="flex-1 cursor-pointer font-medium"
                            >
                              {option}
                            </Label>
                          </div>
                        </motion.div>
                      ))}
                    </RadioGroup>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation with Animations */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-3 mt-6"
        >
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
            className="flex-1 gap-2 bg-gradient-to-r from-[#3B82F6] to-[#34D399] hover:from-[#3B82F6]/90 hover:to-[#34D399]/90"
          >
            {step === questions.length ? "Ver Resultado" : "Próximo"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
