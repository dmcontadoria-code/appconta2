import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { LucideIcon } from "lucide-react";
import { cn } from "../ui/utils";

type DoctorStatsCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  change: string;
  color: string;
  bgColor: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
};

export function DoctorStatsCard({
  icon: Icon,
  label,
  value,
  change,
  color,
  bgColor,
  trend = "up",
  className,
}: DoctorStatsCardProps) {
  const trendColor = trend === "up" ? "text-[#34D399]" : trend === "down" ? "text-[#EF4444]" : "text-muted-foreground";
  const trendBg = trend === "up" ? "bg-[#34D399]/10" : trend === "down" ? "bg-[#EF4444]/10" : "bg-muted";

  return (
    <Card className={cn("border-border transition-all hover:shadow-lg hover:scale-[1.02] duration-300", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center transition-transform hover:scale-110 duration-300`}>
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
          <Badge
            variant="secondary"
            className={cn(trendBg, trendColor, "animate-in fade-in slide-in-from-right-2 duration-500")}
          >
            {change}
          </Badge>
        </div>
        <p className="text-muted-foreground mb-1">{label}</p>
        <p className={cn(color, "transition-all duration-300")}>{value}</p>
      </CardContent>
    </Card>
  );
}
