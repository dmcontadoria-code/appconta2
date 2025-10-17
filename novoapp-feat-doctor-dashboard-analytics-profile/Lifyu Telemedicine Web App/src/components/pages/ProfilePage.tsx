import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Save,
  Camera,
  FileText,
  Clock,
  Activity,
  Briefcase,
  Star,
  Award,
  GraduationCap,
} from "lucide-react";

type ProfilePageProps = {
  onNavigate: (page: string) => void;
  userType?: "patient" | "doctor";
};

export function ProfilePage({ onNavigate, userType = "patient" }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  const [patientData, setPatientData] = useState({
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 99999-9999",
    birthdate: "15/03/1990",
    address: "São Paulo, SP",
    bloodType: "O+",
    weight: "75 kg",
    height: "1.75 m",
  });

  const [doctorData, setDoctorData] = useState({
    name: "Dr. Roberto Silva",
    email: "roberto.silva@lifyu.com",
    phone: "(11) 98765-4321",
    birthdate: "20/05/1980",
    address: "São Paulo, SP",
    crm: "CRM 12345/SP",
    specialty: "Cardiologista",
    subspecialty: "Eletrofisiologia Cardíaca",
    bio: "Cardiologista com mais de 15 anos de experiência em diagnóstico e tratamento de arritmias cardíacas. Formado pela USP com especialização em eletrofisiologia.",
    education: "Medicina - USP (2003)\nResidência em Cardiologia - InCor (2006)\nFellowship em Eletrofisiologia - Harvard Medical School (2008)",
    availableHours: "Segunda a Sexta: 08:00 - 18:00",
    consultationPrice: "R$ 350,00",
    languages: "Português, Inglês, Espanhol",
  });

  const profileData = userType === "doctor" ? doctorData : patientData;
  const setProfileData = userType === "doctor" ? setDoctorData : setPatientData;

  const consultationHistory = [
    {
      id: 1,
      doctor: "Dr. Ana Silva",
      specialty: "Cardiologista",
      date: "15 Out 2025",
      status: "Concluída",
      notes: "Consulta de rotina. Pressão arterial normal.",
    },
    {
      id: 2,
      doctor: "Dra. Maria Oliveira",
      specialty: "Dermatologista",
      date: "02 Out 2025",
      status: "Concluída",
      notes: "Avaliação de pele. Prescritos cuidados preventivos.",
    },
    {
      id: 3,
      doctor: "Dr. Carlos Santos",
      specialty: "Clínico Geral",
      date: "20 Set 2025",
      status: "Concluída",
      notes: "Check-up anual. Exames solicitados.",
    },
  ];

  const healthRecords = [
    {
      id: 1,
      type: "Exame de Sangue",
      date: "10 Out 2025",
      doctor: "Dr. Carlos Santos",
      status: "Disponível",
    },
    {
      id: 2,
      type: "Raio-X",
      date: "15 Set 2025",
      doctor: "Dr. Roberto Lima",
      status: "Disponível",
    },
    {
      id: 3,
      type: "Eletrocardiograma",
      date: "15 Out 2025",
      doctor: "Dr. Ana Silva",
      status: "Disponível",
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Aqui seria feita a chamada para salvar os dados
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1>Meu Perfil</h1>
          <p className="text-muted-foreground">
            {userType === "doctor" 
              ? "Gerencie suas informações profissionais e credenciais"
              : "Gerencie suas informações pessoais e histórico médico"
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <Avatar className="w-24 h-24 border-4 border-[#3B82F6]">
                      <AvatarImage src={
                        userType === "doctor" 
                          ? "https://api.dicebear.com/7.x/avataaars/svg?seed=roberto" 
                          : "https://api.dicebear.com/7.x/avataaars/svg?seed=joaosilva"
                      } />
                      <AvatarFallback>
                        {userType === "doctor" ? "DR" : "JS"}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="icon"
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                  <h3>{profileData.name}</h3>
                  <p className="text-muted-foreground">{profileData.email}</p>
                  {userType === "doctor" && "specialty" in profileData && (
                    <p className="text-muted-foreground mt-1">{profileData.specialty}</p>
                  )}
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <Badge
                      variant="secondary"
                      className="bg-[#34D399]/10 text-[#34D399]"
                    >
                      {userType === "doctor" ? "Médico Verificado" : "Paciente Verificado"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle>Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {userType === "doctor" ? (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>Consultas Realizadas</span>
                      </div>
                      <span>1,234</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Star className="w-4 h-4" />
                        <span>Avaliação</span>
                      </div>
                      <span>4.9 ⭐</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Activity className="w-4 h-4" />
                        <span>Pacientes Ativos</span>
                      </div>
                      <span>342</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>Consultas</span>
                      </div>
                      <span>12</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <FileText className="w-4 h-4" />
                        <span>Exames</span>
                      </div>
                      <span>8</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Activity className="w-4 h-4" />
                        <span>Triagens</span>
                      </div>
                      <span>5</span>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className={`grid w-full ${userType === "doctor" ? "grid-cols-4" : "grid-cols-3"}`}>
                <TabsTrigger value="personal">Dados Pessoais</TabsTrigger>
                {userType === "doctor" && (
                  <TabsTrigger value="professional">Profissional</TabsTrigger>
                )}
                <TabsTrigger value="history">Histórico</TabsTrigger>
                <TabsTrigger value="records">Documentos</TabsTrigger>
              </TabsList>

              {/* Personal Info Tab */}
              <TabsContent value="personal">
                <Card className="border-border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Informações Pessoais</CardTitle>
                        <CardDescription>
                          Mantenha seus dados atualizados
                        </CardDescription>
                      </div>
                      <Button
                        variant={isEditing ? "default" : "outline"}
                        size="sm"
                        onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                        className="gap-2"
                      >
                        {isEditing ? (
                          <>
                            <Save className="w-4 h-4" />
                            Salvar
                          </>
                        ) : (
                          <>
                            <Edit className="w-4 h-4" />
                            Editar
                          </>
                        )}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nome Completo</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="name"
                            value={profileData.name}
                            onChange={(e) =>
                              setProfileData({ ...profileData, name: e.target.value })
                            }
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            onChange={(e) =>
                              setProfileData({ ...profileData, email: e.target.value })
                            }
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefone</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="phone"
                            value={profileData.phone}
                            onChange={(e) =>
                              setProfileData({ ...profileData, phone: e.target.value })
                            }
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="birthdate">Data de Nascimento</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="birthdate"
                            value={profileData.birthdate}
                            onChange={(e) =>
                              setProfileData({
                                ...profileData,
                                birthdate: e.target.value,
                              })
                            }
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="address">Endereço</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="address"
                            value={profileData.address}
                            onChange={(e) =>
                              setProfileData({ ...profileData, address: e.target.value })
                            }
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    {userType === "patient" && "bloodType" in profileData && (
                      <div>
                        <h4 className="mb-4">Informações de Saúde</h4>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="bloodType">Tipo Sanguíneo</Label>
                            <Input
                              id="bloodType"
                              value={profileData.bloodType}
                              onChange={(e) =>
                                setProfileData({
                                  ...profileData,
                                  bloodType: e.target.value,
                                })
                              }
                              disabled={!isEditing}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="weight">Peso</Label>
                            <Input
                              id="weight"
                              value={profileData.weight}
                              onChange={(e) =>
                                setProfileData({ ...profileData, weight: e.target.value })
                              }
                              disabled={!isEditing}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="height">Altura</Label>
                            <Input
                              id="height"
                              value={profileData.height}
                              onChange={(e) =>
                                setProfileData({ ...profileData, height: e.target.value })
                              }
                              disabled={!isEditing}
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {userType === "doctor" && (
                <TabsContent value="professional">
                  <Card className="border-border">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle>Informações Profissionais</CardTitle>
                          <CardDescription>
                            Credenciais e dados de atendimento
                          </CardDescription>
                        </div>
                        <Button
                          variant={isEditing ? "default" : "outline"}
                          size="sm"
                          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
                          className="gap-2"
                        >
                          {isEditing ? (
                            <>
                              <Save className="w-4 h-4" />
                              Salvar
                            </>
                          ) : (
                            <>
                              <Edit className="w-4 h-4" />
                              Editar
                            </>
                          )}
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {"crm" in profileData && (
                        <>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="crm">CRM / Registro Profissional</Label>
                              <div className="relative">
                                <Award className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  id="crm"
                                  value={profileData.crm}
                                  onChange={(e) =>
                                    setProfileData({ ...profileData, crm: e.target.value })
                                  }
                                  disabled={!isEditing}
                                  className="pl-10"
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="specialty">Especialidade</Label>
                              <div className="relative">
                                <Briefcase className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  id="specialty"
                                  value={profileData.specialty}
                                  onChange={(e) =>
                                    setProfileData({ ...profileData, specialty: e.target.value })
                                  }
                                  disabled={!isEditing}
                                  className="pl-10"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="subspecialty">Subespecialidade</Label>
                            <Input
                              id="subspecialty"
                              value={profileData.subspecialty}
                              onChange={(e) =>
                                setProfileData({ ...profileData, subspecialty: e.target.value })
                              }
                              disabled={!isEditing}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="bio">Biografia / Apresentação</Label>
                            <Textarea
                              id="bio"
                              value={profileData.bio}
                              onChange={(e) =>
                                setProfileData({ ...profileData, bio: e.target.value })
                              }
                              disabled={!isEditing}
                              rows={4}
                              className="resize-none"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="education">Formação Acadêmica</Label>
                            <Textarea
                              id="education"
                              value={profileData.education}
                              onChange={(e) =>
                                setProfileData({ ...profileData, education: e.target.value })
                              }
                              disabled={!isEditing}
                              rows={4}
                              className="resize-none"
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="availableHours">Horário de Atendimento</Label>
                              <div className="relative">
                                <Clock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  id="availableHours"
                                  value={profileData.availableHours}
                                  onChange={(e) =>
                                    setProfileData({ ...profileData, availableHours: e.target.value })
                                  }
                                  disabled={!isEditing}
                                  className="pl-10"
                                />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="consultationPrice">Valor da Consulta</Label>
                              <Input
                                id="consultationPrice"
                                value={profileData.consultationPrice}
                                onChange={(e) =>
                                  setProfileData({ ...profileData, consultationPrice: e.target.value })
                                }
                                disabled={!isEditing}
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="languages">Idiomas</Label>
                            <Input
                              id="languages"
                              value={profileData.languages}
                              onChange={(e) =>
                                setProfileData({ ...profileData, languages: e.target.value })
                              }
                              disabled={!isEditing}
                              placeholder="Ex: Português, Inglês, Espanhol"
                            />
                          </div>

                          <div className="pt-4 border-t">
                            <p className="text-xs text-muted-foreground">
                              {/* TODO: Integrar com API de atualização de perfil médico */}
                              {/* Endpoint: /api/doctor/profile/update */}
                              * As informações profissionais são verificadas pela equipe Lifyu antes de serem publicadas.
                            </p>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              )}

              {/* History Tab */}
              <TabsContent value="history">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Histórico de Consultas</CardTitle>
                    <CardDescription>Suas consultas anteriores</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {consultationHistory.map((consultation) => (
                      <div
                        key={consultation.id}
                        className="p-4 rounded-xl bg-muted/50 space-y-2"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4>{consultation.doctor}</h4>
                            <p className="text-muted-foreground">
                              {consultation.specialty}
                            </p>
                          </div>
                          <Badge
                            variant="secondary"
                            className="bg-[#34D399]/10 text-[#34D399]"
                          >
                            {consultation.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{consultation.date}</span>
                        </div>
                        <p className="text-muted-foreground">{consultation.notes}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Records Tab */}
              <TabsContent value="records">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Documentos e Exames</CardTitle>
                    <CardDescription>Seus registros médicos</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {healthRecords.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-[#3B82F6]" />
                          </div>
                          <div>
                            <h4>{record.type}</h4>
                            <p className="text-muted-foreground">
                              {record.date} • {record.doctor}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          Visualizar
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
