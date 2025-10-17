import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { MessageSquare, Phone, Video } from "lucide-react";

type Patient = {
  id: number;
  name: string;
  lastVisit: string;
  condition: string;
  status: "active" | "pending" | "completed";
  image: string;
  priority?: "high" | "medium" | "low";
};

type PatientListProps = {
  patients?: Patient[];
  onPatientClick?: (patientId: number) => void;
  onChatClick?: (patientId: number) => void;
  showActions?: boolean;
  className?: string;
};

const defaultPatients: Patient[] = [
  {
    id: 1,
    name: "Maria Silva",
    lastVisit: "Há 2 dias",
    condition: "Acompanhamento cardíaco",
    status: "active",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=mariasilva",
    priority: "high",
  },
  {
    id: 2,
    name: "Carlos Souza",
    lastVisit: "Há 5 dias",
    condition: "Consulta inicial",
    status: "active",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos",
    priority: "medium",
  },
  {
    id: 3,
    name: "Ana Paula",
    lastVisit: "Há 1 semana",
    condition: "Revisão de exames",
    status: "pending",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=anapaula",
    priority: "medium",
  },
  {
    id: 4,
    name: "Roberto Lima",
    lastVisit: "Há 2 semanas",
    condition: "Check-up completo",
    status: "completed",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=roberto",
    priority: "low",
  },
];

export function PatientList({
  patients = defaultPatients,
  onPatientClick,
  onChatClick,
  showActions = true,
  className,
}: PatientListProps) {
  const getStatusBadge = (status: Patient["status"]) => {
    const statusConfig = {
      active: { label: "Ativo", className: "bg-[#34D399]/10 text-[#34D399]" },
      pending: { label: "Pendente", className: "bg-[#F59E0B]/10 text-[#F59E0B]" },
      completed: { label: "Concluído", className: "bg-[#3B82F6]/10 text-[#3B82F6]" },
    };
    
    return statusConfig[status];
  };

  const getPriorityIndicator = (priority?: Patient["priority"]) => {
    if (!priority) return null;
    
    const colors = {
      high: "bg-[#EF4444]",
      medium: "bg-[#F59E0B]",
      low: "bg-[#34D399]",
    };
    
    return <div className={`w-2 h-2 rounded-full ${colors[priority]} animate-pulse`} />;
  };

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Pacientes Recentes</CardTitle>
            <CardDescription>Últimos atendimentos e acompanhamentos</CardDescription>
          </div>
          <Button variant="ghost" size="sm">
            Ver todos
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* TODO: Integrar com API de pacientes do médico */}
          {/* Endpoint esperado: /api/doctor/patients */}
          {patients.map((patient, index) => (
            <div
              key={patient.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all cursor-pointer animate-in fade-in slide-in-from-left duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => onPatientClick?.(patient.id)}
            >
              <div className="relative">
                <Avatar className="w-12 h-12 border-2 border-[#3B82F6]">
                  <AvatarImage src={patient.image} />
                  <AvatarFallback>
                    {patient.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                {getPriorityIndicator(patient.priority) && (
                  <div className="absolute -top-1 -right-1">
                    {getPriorityIndicator(patient.priority)}
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="truncate">{patient.name}</h4>
                  <Badge
                    variant="secondary"
                    className={getStatusBadge(patient.status).className}
                  >
                    {getStatusBadge(patient.status).label}
                  </Badge>
                </div>
                <p className="text-muted-foreground truncate">{patient.condition}</p>
                <span className="text-muted-foreground">{patient.lastVisit}</span>
              </div>

              {showActions && (
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-9 w-9"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChatClick?.(patient.id);
                    }}
                    title="Enviar mensagem"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-9 w-9"
                    title="Ligar"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-9 w-9"
                    title="Video chamada"
                  >
                    <Video className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
