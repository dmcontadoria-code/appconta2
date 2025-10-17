import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DoctorCard } from "../DoctorCard";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Search, Filter, MapPin, SlidersHorizontal } from "lucide-react";
import { Badge } from "../ui/badge";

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

type DoctorsPageProps = {
  onNavigate: (page: string) => void;
  onViewProfile: (doctor: Doctor) => void;
};

export function DoctorsPage({ onNavigate, onViewProfile }: DoctorsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const specialties = [
    "Todas as Especialidades",
    "Cardiologia",
    "Dermatologia",
    "Pediatria",
    "Ortopedia",
    "Psiquiatria",
    "Clínico Geral",
    "Ginecologia",
    "Neurologia",
  ];

  const locations = [
    "Todas as Localizações",
    "São Paulo - SP",
    "Rio de Janeiro - RJ",
    "Belo Horizonte - MG",
    "Brasília - DF",
    "Online",
  ];

  const doctors = [
    {
      name: "Dr. Ana Silva",
      specialty: "Cardiologista",
      location: "São Paulo - SP",
      rating: 4.9,
      reviews: 234,
      experience: 15,
      price: "R$ 250",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=anasilva",
      available: true,
    },
    {
      name: "Dr. Carlos Santos",
      specialty: "Dermatologista",
      location: "Rio de Janeiro - RJ",
      rating: 4.8,
      reviews: 189,
      experience: 12,
      price: "R$ 200",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlossantos",
      available: true,
    },
    {
      name: "Dra. Maria Oliveira",
      specialty: "Pediatra",
      location: "Belo Horizonte - MG",
      rating: 5.0,
      reviews: 312,
      experience: 20,
      price: "R$ 180",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=mariaoliveira",
      available: true,
    },
    {
      name: "Dr. João Costa",
      specialty: "Ortopedista",
      location: "São Paulo - SP",
      rating: 4.7,
      reviews: 156,
      experience: 10,
      price: "R$ 300",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=joaocosta",
      available: false,
    },
    {
      name: "Dra. Paula Ferreira",
      specialty: "Psiquiatra",
      location: "Online",
      rating: 4.9,
      reviews: 278,
      experience: 18,
      price: "R$ 220",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=paulaferreira",
      available: true,
    },
    {
      name: "Dr. Roberto Lima",
      specialty: "Clínico Geral",
      location: "Brasília - DF",
      rating: 4.6,
      reviews: 142,
      experience: 8,
      price: "R$ 150",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=robertolima",
      available: true,
    },
    {
      name: "Dra. Beatriz Souza",
      specialty: "Ginecologista",
      location: "São Paulo - SP",
      rating: 4.9,
      reviews: 298,
      experience: 16,
      price: "R$ 280",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=beatrizsouza",
      available: true,
    },
    {
      name: "Dr. Fernando Alves",
      specialty: "Neurologista",
      location: "Rio de Janeiro - RJ",
      rating: 4.8,
      reviews: 201,
      experience: 14,
      price: "R$ 320",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=fernandoalves",
      available: true,
    },
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === "all" ||
      doctor.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    const matchesLocation =
      selectedLocation === "all" || doctor.location === selectedLocation;

    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1>Encontre o Médico Ideal</h1>
          <p className="text-muted-foreground">
            Conectamos você aos melhores profissionais de saúde
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="mb-8 border-border">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Search Bar */}
                <motion.div 
                  className="relative"
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por médico ou especialidade..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </motion.div>

                {/* Filter Toggle */}
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="gap-2"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Filtros
                    {(selectedSpecialty !== "all" || selectedLocation !== "all") && (
                      <Badge variant="secondary" className="ml-2 bg-[#3B82F6] text-white">
                        Ativos
                      </Badge>
                    )}
                  </Button>
                  <motion.span 
                    className="text-muted-foreground"
                    key={filteredDoctors.length}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {filteredDoctors.length} médicos encontrados
                  </motion.span>
                </div>

                {/* Filters */}
                <AnimatePresence>
                  {showFilters && (
                    <motion.div 
                      className="grid md:grid-cols-2 gap-4 pt-4 border-t border-border"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="space-y-2">
                        <label className="text-muted-foreground flex items-center gap-2">
                          <Filter className="w-4 h-4" />
                          Especialidade
                        </label>
                        <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione uma especialidade" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todas as Especialidades</SelectItem>
                            {specialties.slice(1).map((specialty) => (
                              <SelectItem
                                key={specialty}
                                value={specialty.toLowerCase()}
                              >
                                {specialty}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-muted-foreground flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Localização
                        </label>
                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione uma localização" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">Todas as Localizações</SelectItem>
                            {locations.slice(1).map((location) => (
                              <SelectItem key={location} value={location}>
                                {location}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Filters */}
        {(selectedSpecialty !== "all" || selectedLocation !== "all") && (
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedSpecialty !== "all" && (
              <Badge
                variant="secondary"
                className="bg-[#3B82F6]/10 text-[#3B82F6] gap-2 px-3 py-1.5"
              >
                {specialties.find((s) =>
                  s.toLowerCase().includes(selectedSpecialty)
                )}
                <button
                  onClick={() => setSelectedSpecialty("all")}
                  className="ml-1 hover:text-[#3B82F6]"
                >
                  ×
                </button>
              </Badge>
            )}
            {selectedLocation !== "all" && (
              <Badge
                variant="secondary"
                className="bg-[#34D399]/10 text-[#34D399] gap-2 px-3 py-1.5"
              >
                {selectedLocation}
                <button
                  onClick={() => setSelectedLocation("all")}
                  className="ml-1 hover:text-[#34D399]"
                >
                  ×
                </button>
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedSpecialty("all");
                setSelectedLocation("all");
              }}
            >
              Limpar filtros
            </Button>
          </div>
        )}

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {filteredDoctors.map((doctor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <DoctorCard
                  {...doctor}
                  onViewProfile={() => onViewProfile(doctor)}
                  onBook={() => {
                    alert(`Agendando consulta com ${doctor.name}`);
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-border">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3>Nenhum médico encontrado</h3>
                <p className="text-muted-foreground mt-2">
                  Tente ajustar seus filtros ou termo de busca
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedSpecialty("all");
                    setSelectedLocation("all");
                  }}
                >
                  Limpar filtros
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
