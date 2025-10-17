import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Heart,
  Pill,
  BookOpen,
  Search,
  Clock,
  TrendingUp,
  Activity,
  Apple,
  Droplet,
  Moon,
  Dumbbell,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";

type HealthPageProps = {
  onNavigate: (page: string) => void;
};

export function HealthPage({ onNavigate }: HealthPageProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const articles = [
    {
      id: 1,
      title: "10 Dicas para Manter uma Alimentação Saudável",
      category: "Nutrição",
      readTime: "5 min",
      image: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjB3ZWxsbmVzc3xlbnwxfHx8fDE3NjA2ODk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt: "Descubra como uma alimentação equilibrada pode melhorar sua qualidade de vida.",
    },
    {
      id: 2,
      title: "A Importância do Sono para a Saúde Mental",
      category: "Bem-estar",
      readTime: "7 min",
      image: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjB3ZWxsbmVzc3xlbnwxfHx8fDE3NjA2ODk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt: "Entenda como o sono afeta sua saúde mental e aprenda a dormir melhor.",
    },
    {
      id: 3,
      title: "Exercícios para Fazer em Casa",
      category: "Fitness",
      readTime: "6 min",
      image: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjB3ZWxsbmVzc3xlbnwxfHx8fDE3NjA2ODk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt: "Rotinas de exercícios simples para manter o corpo ativo sem sair de casa.",
    },
    {
      id: 4,
      title: "Como Prevenir Doenças Cardiovasculares",
      category: "Prevenção",
      readTime: "8 min",
      image: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGglMjB3ZWxsbmVzc3xlbnwxfHx8fDE3NjA2ODk5Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      excerpt: "Conheça os principais fatores de risco e como se proteger.",
    },
  ];

  const medications = [
    {
      name: "Paracetamol",
      indication: "Dor e febre",
      dosage: "500mg - 1g a cada 6h",
      info: "Analgésico e antitérmico comum",
    },
    {
      name: "Ibuprofeno",
      indication: "Dor e inflamação",
      dosage: "400-600mg a cada 8h",
      info: "Anti-inflamatório não esteroidal",
    },
    {
      name: "Dipirona",
      indication: "Dor e febre",
      dosage: "500mg a cada 6h",
      info: "Analgésico e antitérmico",
    },
    {
      name: "Amoxicilina",
      indication: "Infecções bacterianas",
      dosage: "Conforme prescrição",
      info: "Antibiótico - Necessita receita",
    },
  ];

  const healthTips = [
    {
      icon: Droplet,
      title: "Hidratação",
      tip: "Beba pelo menos 2L de água por dia",
      color: "text-[#3B82F6]",
      bgColor: "bg-[#3B82F6]/10",
    },
    {
      icon: Apple,
      title: "Alimentação",
      tip: "Consuma 5 porções de frutas/verduras",
      color: "text-[#34D399]",
      bgColor: "bg-[#34D399]/10",
    },
    {
      icon: Dumbbell,
      title: "Exercícios",
      tip: "30 minutos de atividade física diária",
      color: "text-[#F59E0B]",
      bgColor: "bg-[#F59E0B]/10",
    },
    {
      icon: Moon,
      title: "Sono",
      tip: "Durma 7-8 horas por noite",
      color: "text-[#8B5CF6]",
      bgColor: "bg-[#8B5CF6]/10",
    },
  ];

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1>Saúde e Bem-estar</h1>
          <p className="text-muted-foreground">
            Informações confiáveis para cuidar melhor da sua saúde
          </p>
        </div>

        {/* Health Tips */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {healthTips.map((tip, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`w-12 h-12 rounded-xl ${tip.bgColor} flex items-center justify-center mx-auto mb-3`}
                >
                  <tip.icon className={`w-6 h-6 ${tip.color}`} />
                </div>
                <h4>{tip.title}</h4>
                <p className="text-muted-foreground mt-1">{tip.tip}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="articles" className="space-y-6">
          <TabsList>
            <TabsTrigger value="articles" className="gap-2">
              <BookOpen className="w-4 h-4" />
              Artigos
            </TabsTrigger>
            <TabsTrigger value="medications" className="gap-2">
              <Pill className="w-4 h-4" />
              Medicamentos
            </TabsTrigger>
          </TabsList>

          {/* Articles Tab */}
          <TabsContent value="articles" className="space-y-6">
            {/* Search */}
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Buscar artigos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Featured Article */}
            <Card className="border-border overflow-hidden hover:shadow-lg transition-all">
              <div className="grid md:grid-cols-2">
                <ImageWithFallback
                  src={articles[0].image}
                  alt={articles[0].title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <CardContent className="p-6 flex flex-col justify-center">
                  <Badge
                    variant="secondary"
                    className="bg-[#3B82F6]/10 text-[#3B82F6] w-fit mb-3"
                  >
                    Destaque
                  </Badge>
                  <h2 className="mb-3">{articles[0].title}</h2>
                  <p className="text-muted-foreground mb-4">{articles[0].excerpt}</p>
                  <div className="flex items-center gap-4 text-muted-foreground mb-4">
                    <Badge variant="secondary">{articles[0].category}</Badge>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{articles[0].readTime}</span>
                    </div>
                  </div>
                  <Button className="w-fit">Ler Artigo</Button>
                </CardContent>
              </div>
            </Card>

            {/* Articles Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.slice(1).map((article) => (
                <Card
                  key={article.id}
                  className="border-border hover:shadow-lg transition-all overflow-hidden cursor-pointer"
                >
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary">{article.category}</Badge>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <h3 className="mb-2">{article.title}</h3>
                    <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                    <Button variant="ghost" className="gap-2 p-0">
                      Ler mais
                      <TrendingUp className="w-3 h-3" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-6">
            <Card className="border-border border-[#F59E0B]">
              <CardContent className="p-6">
                <div className="flex gap-3">
                  <Activity className="w-6 h-6 text-[#F59E0B] flex-shrink-0" />
                  <div>
                    <h4 className="text-[#F59E0B] mb-2">Aviso Importante</h4>
                    <p className="text-muted-foreground">
                      As informações sobre medicamentos são apenas educativas. Nunca se
                      automedique. Sempre consulte um médico ou farmacêutico antes de
                      usar qualquer medicamento.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {medications.map((medication, index) => (
                <Card
                  key={index}
                  className="border-border hover:shadow-lg transition-all"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center">
                          <Pill className="w-6 h-6 text-[#3B82F6]" />
                        </div>
                        <div>
                          <CardTitle>{medication.name}</CardTitle>
                          <CardDescription>{medication.indication}</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <Label className="text-muted-foreground">Dosagem:</Label>
                      <p>{medication.dosage}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Informação:</Label>
                      <p>{medication.info}</p>
                    </div>
                    <Button variant="outline" className="w-full">
                      Ver Detalhes
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <Card className="mt-8 bg-gradient-to-br from-[#3B82F6] to-[#34D399] text-white border-0">
          <CardContent className="p-8 text-center">
            <Heart className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-white mb-3">Tem alguma dúvida sobre saúde?</h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Converse com nosso assistente de IA ou agende uma consulta com um
              especialista
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                variant="secondary"
                size="lg"
                className="gap-2 bg-white text-[#3B82F6]"
                onClick={() => onNavigate("chat")}
              >
                Chat com IA
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 border-white text-white hover:bg-white/10"
                onClick={() => onNavigate("doctors")}
              >
                Encontrar Médico
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
