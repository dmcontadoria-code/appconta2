import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  Calendar,
  Clock,
  Users,
  TrendingUp,
  Bell,
  Video,
  FileText,
  Star,
  DollarSign,
  Home,
  Settings,
  User,
  Activity,
  Briefcase,
  AlertCircle,
  MessageSquare,
  Phone,
  Mail,
} from "lucide-react";
import { Sidebar, SidebarBody, SidebarLink } from "../ui/sidebar-custom";
import { DoctorStatsCard } from "../doctor/DoctorStatsCard";
import { ConsultationChart } from "../doctor/ConsultationChart";
import { PatientList } from "../doctor/PatientList";

type DoctorDashboardProps = {
  onNavigate: (page: string) => void;
};

export function DoctorDashboard({ onNavigate }: DoctorDashboardProps) {
  const [open, setOpen] = useState(false);

  const sidebarLinks = [
    {
      label: "Dashboard",
      href: "#",
      icon: <Home className="text-[#3B82F6] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("doctor-dashboard"),
    },
    {
      label: "Pacientes",
      href: "#",
      icon: <Users className="text-[#34D399] h-5 w-5 flex-shrink-0" />,
      onClick: () => {},
    },
    {
      label: "Agenda",
      href: "#",
      icon: <Calendar className="text-[#8B5CF6] h-5 w-5 flex-shrink-0" />,
      onClick: () => {},
    },
    {
      label: "Relatórios",
      href: "#",
      icon: <TrendingUp className="text-[#F59E0B] h-5 w-5 flex-shrink-0" />,
      onClick: () => {},
    },
    {
      label: "Documentos",
      href: "#",
      icon: <FileText className="text-[#EF4444] h-5 w-5 flex-shrink-0" />,
      onClick: () => {},
    },
    {
      label: "Perfil",
      href: "#",
      icon: <User className="text-[#6366F1] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("profile"),
    },
    {
      label: "Configurações",
      href: "#",
      icon: <Settings className="text-muted-foreground h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("settings"),
    },
  ];

  const todayAppointments = [
    {
      id: 1,
      patient: "Maria Silva",
      time: "09:00",
      type: "Video Consulta",
      status: "Confirmada",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
      urgent: false,
    },
    {
      id: 2,
      patient: "João Santos",
      time: "10:30",
      type: "Presencial",
      status: "Aguardando",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=joao",
      urgent: true,
    },
    {
      id: 3,
      patient: "Ana Costa",
      time: "14:00",
      type: "Video Consulta",
      status: "Confirmada",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=anacosta",
      urgent: false,
    },
    {
      id: 4,
      patient: "Pedro Oliveira",
      time: "15:30",
      type: "Presencial",
      status: "Confirmada",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=pedro",
      urgent: false,
    },
  ];

  const stats = [
    {
      icon: Users,
      label: "Pacientes Atendidos",
      value: "1,234",
      change: "+12%",
      color: "text-[#3B82F6]",
      bgColor: "bg-[#3B82F6]/10",
      trend: "up" as const,
    },
    {
      icon: Calendar,
      label: "Consultas Este Mês",
      value: "89",
      change: "+8%",
      color: "text-[#34D399]",
      bgColor: "bg-[#34D399]/10",
      trend: "up" as const,
    },
    {
      icon: Star,
      label: "Avaliação Média",
      value: "4.9",
      change: "+0.2",
      color: "text-[#F59E0B]",
      bgColor: "bg-[#F59E0B]/10",
      trend: "up" as const,
    },
    {
      icon: DollarSign,
      label: "Receita Mensal",
      value: "R$ 45k",
      change: "+15%",
      color: "text-[#8B5CF6]",
      bgColor: "bg-[#8B5CF6]/10",
      trend: "up" as const,
    },
  ];

  const consultationAlerts = [
    {
      id: 1,
      type: "urgent",
      icon: AlertCircle,
      title: "Consulta urgente solicitada",
      patient: "Carlos Mendes",
      message: "Paciente relata dores intensas no peito. Requer atenção imediata.",
      time: "Há 5 min",
      color: "text-[#EF4444]",
      bgColor: "bg-[#EF4444]/10",
      borderColor: "border-[#EF4444]/20",
    },
    {
      id: 2,
      type: "pending",
      icon: Clock,
      title: "Exames pendentes de análise",
      patient: "Ana Silva",
      message: "3 exames laboratoriais aguardando revisão e laudo.",
      time: "Há 20 min",
      color: "text-[#F59E0B]",
      bgColor: "bg-[#F59E0B]/10",
      borderColor: "border-[#F59E0B]/20",
    },
    {
      id: 3,
      type: "followup",
      icon: Bell,
      title: "Acompanhamento necessário",
      patient: "Roberto Costa",
      message: "Retorno programado para revisão de tratamento.",
      time: "Há 1 hora",
      color: "text-[#3B82F6]",
      bgColor: "bg-[#3B82F6]/10",
      borderColor: "border-[#3B82F6]/20",
    },
  ];

  const notifications = [
    {
      icon: Bell,
      message: "Nova consulta agendada para amanhã",
      time: "Há 10 min",
      color: "text-[#3B82F6]",
    },
    {
      icon: FileText,
      message: "Resultado de exame disponível",
      time: "Há 1 hora",
      color: "text-[#34D399]",
    },
    {
      icon: Star,
      message: "Nova avaliação recebida (5 estrelas)",
      time: "Há 2 horas",
      color: "text-[#F59E0B]",
    },
  ];

  const doctorProfile = {
    name: "Dr. Roberto Silva",
    specialty: "Cardiologista",
    crm: "CRM 12345/SP",
    email: "roberto.silva@lifyu.com",
    phone: "(11) 98765-4321",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=roberto",
    rating: 4.9,
    totalConsultations: 1234,
    availableHours: "Seg-Sex: 08:00-18:00",
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#34D399] rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              {open && (
                <span className="text-[#3B82F6]">
                  Lifyu Pro
                </span>
              )}
            </div>

            {open && (
              <div className="mb-8 p-4 rounded-xl bg-gradient-to-br from-[#3B82F6]/10 to-[#34D399]/10 border border-[#3B82F6]/20 animate-in fade-in slide-in-from-left duration-500">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-12 w-12 border-2 border-[#3B82F6]">
                    <AvatarImage src={doctorProfile.image} />
                    <AvatarFallback>DR</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h4 className="truncate">{doctorProfile.name}</h4>
                    <p className="text-muted-foreground truncate">{doctorProfile.specialty}</p>
                  </div>
                </div>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3 h-3" />
                    <span>{doctorProfile.crm}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-3 h-3 text-[#F59E0B]" />
                    <span>{doctorProfile.rating} ({doctorProfile.totalConsultations} consultas)</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3"
                  onClick={() => onNavigate("profile")}
                >
                  Ver perfil completo
                </Button>
              </div>
            )}

            <div className="flex flex-col gap-2">
              {sidebarLinks.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
            </div>
          </div>

          <div>
            <SidebarLink
              link={{
                label: doctorProfile.name,
                href: "#",
                icon: (
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src={doctorProfile.image} />
                    <AvatarFallback>DR</AvatarFallback>
                  </Avatar>
                ),
                onClick: () => onNavigate("profile"),
              }}
            />
          </div>
        </SidebarBody>
      </Sidebar>

      <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8 animate-in fade-in slide-in-from-top duration-500">
            <h1>Bem-vindo, Dr. Roberto! 👨‍⚕️</h1>
            <p className="text-muted-foreground">
              Confira sua agenda e estatísticas do dia
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <DoctorStatsCard
                key={index}
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
                change={stat.change}
                color={stat.color}
                bgColor={stat.bgColor}
                trend={stat.trend}
                className="animate-in fade-in slide-in-from-bottom duration-500"
                style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
              />
            ))}
          </div>

          {consultationAlerts.length > 0 && (
            <div className="mb-8 animate-in fade-in slide-in-from-left duration-700">
              <Card className="border-border overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-[#EF4444]/5 to-[#F59E0B]/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-[#EF4444]" />
                        Alertas de Consulta
                      </CardTitle>
                      <CardDescription>
                        {consultationAlerts.length} alertas requerem sua atenção
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-[#EF4444]/10 text-[#EF4444]">
                      {consultationAlerts.filter(a => a.type === 'urgent').length} Urgentes
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  {/* TODO: Integrar com API de alertas */}
                  {/* Endpoint: /api/doctor/alerts */}
                  {consultationAlerts.map((alert, index) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-xl border-2 ${alert.borderColor} ${alert.bgColor} transition-all hover:shadow-md animate-in fade-in slide-in-from-right duration-500`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg ${alert.bgColor} flex items-center justify-center flex-shrink-0`}>
                          <alert.icon className={`w-5 h-5 ${alert.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="truncate">{alert.title}</h4>
                            <span className={`text-xs ${alert.color}`}>{alert.time}</span>
                          </div>
                          <p className="font-medium mb-1">{alert.patient}</p>
                          <p className="text-muted-foreground">{alert.message}</p>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="default" className="gap-1">
                              <Video className="w-3 h-3" />
                              Atender agora
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="gap-1"
                              onClick={() => {
                                /* TODO: Implementar navegação para chat com paciente */
                                /* onNavigate("chat") com parâmetro do paciente */
                                onNavigate("chat");
                              }}
                            >
                              <MessageSquare className="w-3 h-3" />
                              Enviar mensagem
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <ConsultationChart 
                type="line" 
                className="border-border animate-in fade-in slide-in-from-bottom duration-700" 
              />
            </div>
            
            <Card className="border-border animate-in fade-in slide-in-from-right duration-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#3B82F6]" />
                  Chat com Pacientes
                </CardTitle>
                <CardDescription>Acesso rápido às conversas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-4 rounded-xl bg-gradient-to-br from-[#3B82F6]/10 to-[#34D399]/10 border border-[#3B82F6]/20">
                  <MessageSquare className="w-10 h-10 text-[#3B82F6] mb-3" />
                  <h4 className="mb-2">Central de Mensagens</h4>
                  <p className="text-muted-foreground mb-4">
                    Comunique-se diretamente com seus pacientes de forma segura e instantânea.
                  </p>
                  <Button
                    className="w-full gap-2"
                    onClick={() => {
                      /* TODO: Implementar integração com sistema de chat */
                      /* API endpoint: /api/doctor/chat */
                      onNavigate("chat");
                    }}
                  >
                    <MessageSquare className="w-4 h-4" />
                    Abrir Chat
                  </Button>
                </div>
                <div className="space-y-2">
                  <p className="text-muted-foreground">Mensagens recentes:</p>
                  <div className="space-y-2">
                    {[
                      { name: "Maria Silva", message: "Obrigada pela consulta!", unread: 2 },
                      { name: "João Santos", message: "Quando posso marcar retorno?", unread: 1 },
                      { name: "Ana Costa", message: "Recebi os exames", unread: 0 },
                    ].map((chat, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                        onClick={() => onNavigate("chat")}
                      >
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.name}`} />
                          <AvatarFallback>{chat.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="truncate">{chat.name}</p>
                          <p className="text-muted-foreground truncate">{chat.message}</p>
                        </div>
                        {chat.unread > 0 && (
                          <Badge variant="secondary" className="bg-[#EF4444] text-white">
                            {chat.unread}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-border animate-in fade-in slide-in-from-bottom duration-700 delay-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Agenda de Hoje</CardTitle>
                      <CardDescription>
                        {todayAppointments.length} consultas agendadas
                      </CardDescription>
                    </div>
                    <Button variant="outline" size="sm">
                      Ver calendário
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {todayAppointments.map((appointment, index) => (
                    <div
                      key={appointment.id}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-colors ${
                        appointment.urgent 
                          ? "bg-[#EF4444]/10 border-2 border-[#EF4444]/20 hover:bg-[#EF4444]/20" 
                          : "bg-muted/50 hover:bg-muted"
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="relative">
                          <Avatar className="w-12 h-12 border-2 border-[#3B82F6]">
                            <AvatarImage src={appointment.image} />
                            <AvatarFallback>
                              {appointment.patient.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          {appointment.urgent && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#EF4444] rounded-full animate-pulse" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="truncate">{appointment.patient}</h4>
                            {appointment.urgent && (
                              <Badge variant="secondary" className="bg-[#EF4444]/10 text-[#EF4444]">
                                Urgente
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{appointment.time}</span>
                            </div>
                            <span>•</span>
                            <span>{appointment.type}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={
                            appointment.status === "Confirmada"
                              ? "bg-[#34D399]/10 text-[#34D399]"
                              : "bg-[#F59E0B]/10 text-[#F59E0B]"
                          }
                        >
                          {appointment.status}
                        </Badge>
                        {appointment.type === "Video Consulta" && (
                          <Button size="sm" className="gap-1">
                            <Video className="w-3 h-3" />
                            Iniciar
                          </Button>
                        )}
                        {appointment.type === "Presencial" && (
                          <Button size="sm" variant="outline">
                            Ver detalhes
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <PatientList
                onChatClick={(patientId) => {
                  /* TODO: Navegar para chat com paciente específico */
                  /* Passar patientId como parâmetro de rota ou estado */
                  console.log("Opening chat with patient:", patientId);
                  onNavigate("chat");
                }}
                className="border-border animate-in fade-in slide-in-from-bottom duration-700 delay-300"
              />
            </div>

            <div className="space-y-6">
              <Card className="border-border animate-in fade-in slide-in-from-right duration-700 delay-200">
                <CardHeader>
                  <CardTitle>Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button className="w-full gap-2 justify-start" variant="outline">
                    <Calendar className="w-4 h-4" />
                    Gerenciar Agenda
                  </Button>
                  <Button className="w-full gap-2 justify-start" variant="outline">
                    <Users className="w-4 h-4" />
                    Ver Pacientes
                  </Button>
                  <Button className="w-full gap-2 justify-start" variant="outline">
                    <FileText className="w-4 h-4" />
                    Prescrições
                  </Button>
                  <Button className="w-full gap-2 justify-start" variant="outline">
                    <TrendingUp className="w-4 h-4" />
                    Relatórios
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border animate-in fade-in slide-in-from-right duration-700 delay-300">
                <CardHeader>
                  <CardTitle>Notificações</CardTitle>
                  <CardDescription>Últimas atualizações</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {notifications.map((notification, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <notification.icon className={`w-4 h-4 ${notification.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-muted-foreground">
                          {notification.message}
                        </p>
                        <span className="text-muted-foreground">{notification.time}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-[#3B82F6] to-[#34D399] text-white border-0 animate-in fade-in slide-in-from-right duration-700 delay-400">
                <CardContent className="p-6">
                  <TrendingUp className="w-10 h-10 mb-4" />
                  <h3 className="text-white mb-2">Ótimo desempenho!</h3>
                  <p className="text-white/90 mb-4">
                    Você está 15% acima da média de avaliações este mês. Continue assim!
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-white text-[#3B82F6]"
                  >
                    Ver estatísticas
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
