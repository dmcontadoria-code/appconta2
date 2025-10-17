import { motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Star,
  MapPin,
  Award,
  Calendar,
  Clock,
  GraduationCap,
  Building,
  Phone,
  Mail,
  Languages,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

type Doctor = {
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviews: number;
  experience: number;
  price: string;
  image: string;
  available?: boolean;
};

type DoctorProfilePageProps = {
  doctor: Doctor;
  onNavigate: (page: string) => void;
  onBack: () => void;
};

export function DoctorProfilePage({ doctor, onNavigate, onBack }: DoctorProfilePageProps) {
  const availableSlots = [
    { date: "Segunda, 20 Out", slots: ["09:00", "10:00", "14:00", "16:00"] },
    { date: "Terça, 21 Out", slots: ["09:00", "11:00", "15:00"] },
    { date: "Quarta, 22 Out", slots: ["10:00", "14:00", "16:00", "17:00"] },
  ];

  const specializations = [
    "Medicina Preventiva",
    "Tratamento de Doenças Crônicas",
    "Cuidados Emergenciais",
  ];

  const education = [
    {
      degree: "Medicina",
      institution: "Universidade de São Paulo (USP)",
      year: "2008",
    },
    {
      degree: "Residência em " + doctor.specialty,
      institution: "Hospital das Clínicas",
      year: "2011",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Button
            variant="ghost"
            className="mb-6 gap-2"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para Médicos
          </Button>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <Avatar className="w-24 h-24 border-4 border-[#3B82F6]">
                      <AvatarImage src={doctor.image} alt={doctor.name} />
                      <AvatarFallback>{doctor.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
                          <p className="text-xl text-muted-foreground mb-3">{doctor.specialty}</p>
                          <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center gap-1">
                              <Star className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                              <span className="font-semibold">{doctor.rating}</span>
                              <span className="text-muted-foreground">({doctor.reviews} avaliações)</span>
                            </div>
                            {doctor.available && (
                              <Badge className="bg-[#34D399] text-white">
                                Disponível Hoje
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="w-5 h-5 text-[#3B82F6]" />
                      <span>{doctor.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Award className="w-5 h-5 text-[#34D399]" />
                      <span>{doctor.experience} anos de experiência</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Building className="w-5 h-5 text-[#8B5CF6]" />
                      <span>Atende em consultório e online</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Languages className="w-5 h-5 text-[#F59E0B]" />
                      <span>Português, Inglês</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#3B82F6]" />
                    Formação e Experiência
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">Especializações</h3>
                    <div className="flex flex-wrap gap-2">
                      {specializations.map((spec, index) => (
                        <Badge key={index} variant="secondary" className="bg-[#3B82F6]/10 text-[#3B82F6]">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Educação</h3>
                    <div className="space-y-3">
                      {education.map((edu, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-[#3B82F6] mt-2" />
                          <div>
                            <p className="font-medium">{edu.degree}</p>
                            <p className="text-sm text-muted-foreground">{edu.institution}</p>
                            <p className="text-sm text-muted-foreground">{edu.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Sobre</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {doctor.name} é um(a) profissional altamente qualificado(a) com {doctor.experience} anos de experiência
                      na área de {doctor.specialty.toLowerCase()}. Dedicado(a) a fornecer cuidados de saúde de alta
                      qualidade, com foco no bem-estar integral dos pacientes e tratamentos baseados em evidências.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border bg-gradient-to-br from-[#3B82F6]/5 to-[#8B5CF6]/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
                    Sugestões Inteligentes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">
                    Com base no seu histórico e necessidades, recomendamos:
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 p-3 bg-background rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-[#34D399] mt-0.5" />
                      <div>
                        <p className="font-medium">Consulta de Rotina</p>
                        <p className="text-sm text-muted-foreground">
                          Ideal para check-up geral e prevenção
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-background rounded-lg opacity-50">
                      <Clock className="w-5 h-5 text-[#3B82F6] mt-0.5" />
                      <div>
                        <p className="font-medium">Agendamento Inteligente</p>
                        <p className="text-sm text-muted-foreground">
                          Funcionalidade em breve - agenda automática baseada em IA
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <Card className="border-border sticky top-4">
                <CardHeader>
                  <CardTitle>Agendar Consulta</CardTitle>
                  <div className="text-3xl font-bold text-[#3B82F6]">{doctor.price}</div>
                  <p className="text-sm text-muted-foreground">por consulta</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#3B82F6]" />
                      Horários Disponíveis
                    </h3>
                    <div className="space-y-3">
                      {availableSlots.map((day, index) => (
                        <div key={index} className="space-y-2">
                          <p className="text-sm font-medium text-muted-foreground">{day.date}</p>
                          <div className="grid grid-cols-2 gap-2">
                            {day.slots.map((slot, slotIndex) => (
                              <Button
                                key={slotIndex}
                                variant="outline"
                                size="sm"
                                className="hover:bg-[#3B82F6] hover:text-white transition-colors"
                              >
                                {slot}
                              </Button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full gap-2 bg-[#3B82F6] hover:bg-[#3B82F6]/90">
                    <Calendar className="w-4 h-4" />
                    Confirmar Agendamento
                  </Button>
                  <div className="space-y-2 pt-4 border-t border-border">
                    <h3 className="font-semibold text-sm">Contato</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <span>(11) 9999-9999</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      <span>contato@lifyu.com.br</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
