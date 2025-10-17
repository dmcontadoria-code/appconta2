import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  Calendar,
  Clock,
  Video,
  MessageSquare,
  Heart,
  Activity,
  FileText,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Home,
  Search,
  User,
  Settings,
  Stethoscope,
  BookOpen,
} from "lucide-react";
import { Sidebar, SidebarBody, SidebarLink } from "../ui/sidebar-custom";

type PatientDashboardProps = {
  onNavigate: (page: string) => void;
};

export function PatientDashboard({ onNavigate }: PatientDashboardProps) {
  const [open, setOpen] = useState(false);

  const sidebarLinks = [
    {
      label: "Dashboard",
      href: "#",
      icon: <Home className="text-[#3B82F6] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("patient-dashboard"),
    },
    {
      label: "Buscar Médicos",
      href: "#",
      icon: <Search className="text-[#34D399] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("doctors"),
    },
    {
      label: "Chat IA",
      href: "#",
      icon: <MessageSquare className="text-[#8B5CF6] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("chat"),
    },
    {
      label: "Triagem",
      href: "#",
      icon: <Stethoscope className="text-[#F59E0B] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("triagem"),
    },
    {
      label: "Saúde",
      href: "#",
      icon: <BookOpen className="text-[#EF4444] h-5 w-5 flex-shrink-0" />,
      onClick: () => onNavigate("health"),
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

  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Ana Silva",
      specialty: "Cardiologista",
      date: "20 Out 2025",
      time: "14:30",
      type: "Video Consulta",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ana",
    },
    {
      id: 2,
      doctor: "Dr. Carlos Santos",
      specialty: "Clínico Geral",
      date: "22 Out 2025",
      time: "10:00",
      type: "Presencial",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos",
    },
  ];

  const recentActivity = [
    {
      icon: CheckCircle2,
      title: "Consulta concluída",
      description: "Dr. Maria Oliveira - Dermatologista",
      time: "Há 2 dias",
      color: "text-[#34D399]",
    },
    {
      icon: FileText,
      title: "Novo exame disponível",
      description: "Hemograma completo",
      time: "Há 3 dias",
      color: "text-[#3B82F6]",
    },
    {
      icon: MessageSquare,
      title: "Nova mensagem",
      description: "Dr. João Costa respondeu sua dúvida",
      time: "Há 5 dias",
      color: "text-[#F59E0B]",
    },
  ];

  const healthMetrics = [
    {
      icon: Heart,
      label: "Frequência Cardíaca",
      value: "72 bpm",
      status: "Normal",
      color: "text-[#EF4444]",
    },
    {
      icon: Activity,
      label: "Pressão Arterial",
      value: "120/80",
      status: "Ótimo",
      color: "text-[#34D399]",
    },
    {
      icon: TrendingUp,
      label: "Peso",
      value: "75 kg",
      status: "Estável",
      color: "text-[#3B82F6]",
    },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#34D399] rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              {open && (
                <span className="text-[#3B82F6]">
                  Lifyu
                </span>
              )}
            </div>

            {/* Links */}
            <div className="flex flex-col gap-2">
              {sidebarLinks.map((link, idx) => (
                <SidebarLink key={idx} link={link} />
              ))}
            </div>
          </div>

          {/* User Profile */}
          <div>
            <SidebarLink
              link={{
                label: "João Silva",
                href: "#",
                icon: (
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=joaosilva" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                ),
                onClick: () => onNavigate("profile"),
              }}
            />
          </div>
        </SidebarBody>
      </Sidebar>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1>Olá, João! 👋</h1>
            <p className="text-muted-foreground">
              Aqui está um resumo da sua saúde e próximas consultas
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card
              className="hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-[#3B82F6]"
              onClick={() => onNavigate("doctors")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <h4>Agendar</h4>
                <p className="text-muted-foreground">Nova consulta</p>
              </CardContent>
            </Card>
            <Card
              className="hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-[#34D399]"
              onClick={() => onNavigate("chat")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#34D399]/10 flex items-center justify-center mx-auto mb-3">
                  <MessageSquare className="w-6 h-6 text-[#34D399]" />
                </div>
                <h4>Chat IA</h4>
                <p className="text-muted-foreground">Tirar dúvidas</p>
              </CardContent>
            </Card>
            <Card
              className="hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-[#8B5CF6]"
              onClick={() => onNavigate("triagem")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/10 flex items-center justify-center mx-auto mb-3">
                  <Activity className="w-6 h-6 text-[#8B5CF6]" />
                </div>
                <h4>Triagem</h4>
                <p className="text-muted-foreground">Avaliar sintomas</p>
              </CardContent>
            </Card>
            <Card
              className="hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-[#F59E0B]"
              onClick={() => onNavigate("health")}
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <h4>Saúde</h4>
                <p className="text-muted-foreground">Artigos e dicas</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Appointments */}
              <Card className="border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Próximas Consultas</CardTitle>
                      <CardDescription>Suas consultas agendadas</CardDescription>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => onNavigate("doctors")}>
                      Ver todas
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <Avatar className="w-12 h-12 border-2 border-[#3B82F6]">
                        <AvatarImage src={appointment.image} />
                        <AvatarFallback>
                          {appointment.doctor.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate">{appointment.doctor}</h4>
                        <p className="text-muted-foreground">{appointment.specialty}</p>
                        <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge
                          variant="secondary"
                          className="bg-[#34D399] text-white"
                        >
                          {appointment.type}
                        </Badge>
                        <Button size="sm" variant="ghost" className="gap-1">
                          {appointment.type === "Video Consulta" && (
                            <Video className="w-3 h-3" />
                          )}
                          Detalhes
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Health Metrics */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Métricas de Saúde</CardTitle>
                  <CardDescription>Seus indicadores mais recentes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {healthMetrics.map((metric, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-xl bg-muted/50 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <metric.icon className={`w-5 h-5 ${metric.color}`} />
                          <Badge variant="secondary" className="bg-[#34D399]/10 text-[#34D399]">
                            {metric.status}
                          </Badge>
                        </div>
                        <div>
                          <p className="text-muted-foreground">{metric.label}</p>
                          <p className={metric.color}>{metric.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Atividade Recente</CardTitle>
                  <CardDescription>Últimas atualizações</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0`}>
                        <activity.icon className={`w-4 h-4 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate">{activity.title}</h4>
                        <p className="text-muted-foreground truncate">
                          {activity.description}
                        </p>
                        <span className="text-muted-foreground">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Tips */}
              <Card className="bg-gradient-to-br from-[#3B82F6] to-[#34D399] text-white border-0">
                <CardContent className="p-6">
                  <Heart className="w-10 h-10 mb-4" />
                  <h3 className="text-white mb-2">Dica de Saúde</h3>
                  <p className="text-white/90 mb-4">
                    Beba pelo menos 2 litros de água por dia para manter-se hidratado
                    e saudável!
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="gap-2 bg-white text-[#3B82F6]"
                    onClick={() => onNavigate("health")}
                  >
                    Ver mais dicas
                    <ArrowRight className="w-3 h-3" />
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
