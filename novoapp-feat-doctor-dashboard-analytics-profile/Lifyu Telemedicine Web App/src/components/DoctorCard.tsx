import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, MapPin, Calendar, Award, Eye } from "lucide-react";

type DoctorCardProps = {
  name: string;
  specialty: string;
  location: string;
  rating: number;
  reviews: number;
  experience: number;
  price: string;
  image: string;
  available?: boolean;
  onViewProfile?: () => void;
  onBook?: () => void;
};

export function DoctorCard({
  name,
  specialty,
  location,
  rating,
  reviews,
  experience,
  price,
  image,
  available = true,
  onViewProfile,
  onBook,
}: DoctorCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 border-border">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16 border-2 border-[#3B82F6]">
            <AvatarImage src={image} alt={name} />
            <AvatarFallback>{name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="truncate">{name}</h3>
            <p className="text-muted-foreground">{specialty}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span className="text-muted-foreground">
                {rating} ({reviews} avaliações)
              </span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-4 h-4 text-[#3B82F6]" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Award className="w-4 h-4 text-[#34D399]" />
          <span>{experience} anos de experiência</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#3B82F6]">{price}</span>
          {available && (
            <Badge variant="secondary" className="bg-[#34D399] text-white">
              Disponível
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button
          className="w-full gap-2"
          onClick={onViewProfile}
        >
          <Eye className="w-4 h-4" />
          Ver Perfil
        </Button>
        {onBook && (
          <Button
            variant="outline"
            className="w-full gap-2"
            onClick={onBook}
            disabled={!available}
          >
            <Calendar className="w-4 h-4" />
            Agendar Consulta
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
