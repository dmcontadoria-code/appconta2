import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "../ui/chart";
import { Line, LineChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts@2.15.2";

type ConsultationChartProps = {
  type?: "line" | "bar";
  title?: string;
  description?: string;
  className?: string;
};

const mockConsultationData = [
  { month: "Jan", consultas: 45, videoConsultas: 30, presenciais: 15 },
  { month: "Fev", consultas: 52, videoConsultas: 35, presenciais: 17 },
  { month: "Mar", consultas: 48, videoConsultas: 32, presenciais: 16 },
  { month: "Abr", consultas: 61, videoConsultas: 42, presenciais: 19 },
  { month: "Mai", consultas: 55, videoConsultas: 38, presenciais: 17 },
  { month: "Jun", consultas: 67, videoConsultas: 45, presenciais: 22 },
  { month: "Jul", consultas: 72, videoConsultas: 50, presenciais: 22 },
  { month: "Ago", consultas: 68, videoConsultas: 48, presenciais: 20 },
  { month: "Set", consultas: 75, videoConsultas: 52, presenciais: 23 },
  { month: "Out", consultas: 89, videoConsultas: 62, presenciais: 27 },
];

const chartConfig = {
  consultas: {
    label: "Total Consultas",
    color: "#3B82F6",
  },
  videoConsultas: {
    label: "Video Consultas",
    color: "#34D399",
  },
  presenciais: {
    label: "Presenciais",
    color: "#8B5CF6",
  },
} satisfies ChartConfig;

export function ConsultationChart({ 
  type = "line", 
  title = "Consultas Mensais",
  description = "Visão geral dos últimos 10 meses",
  className 
}: ConsultationChartProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
          {type === "line" ? (
            <LineChart data={mockConsultationData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="month" 
                tickLine={false}
                axisLine={false}
                className="text-xs"
              />
              <YAxis 
                tickLine={false}
                axisLine={false}
                className="text-xs"
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line 
                type="monotone" 
                dataKey="consultas" 
                stroke="var(--color-consultas)"
                strokeWidth={2}
                dot={{ fill: "var(--color-consultas)", r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1000}
              />
              <Line 
                type="monotone" 
                dataKey="videoConsultas" 
                stroke="var(--color-videoConsultas)"
                strokeWidth={2}
                dot={{ fill: "var(--color-videoConsultas)", r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1200}
              />
              <Line 
                type="monotone" 
                dataKey="presenciais" 
                stroke="var(--color-presenciais)"
                strokeWidth={2}
                dot={{ fill: "var(--color-presenciais)", r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1400}
              />
            </LineChart>
          ) : (
            <BarChart data={mockConsultationData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="month" 
                tickLine={false}
                axisLine={false}
                className="text-xs"
              />
              <YAxis 
                tickLine={false}
                axisLine={false}
                className="text-xs"
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar 
                dataKey="consultas" 
                fill="var(--color-consultas)"
                radius={[8, 8, 0, 0]}
                animationDuration={1000}
              />
            </BarChart>
          )}
        </ChartContainer>
        <div className="mt-4 text-xs text-muted-foreground">
          {/* TODO: Integrar com API real de analytics do backend */}
          * Dados de mock para demonstração. Implementar integração com endpoint /api/doctor/analytics
        </div>
      </CardContent>
    </Card>
  );
}
