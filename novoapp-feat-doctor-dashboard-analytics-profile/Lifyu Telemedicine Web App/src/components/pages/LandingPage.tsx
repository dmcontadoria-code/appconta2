import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import {
  Heart,
  Calendar,
  MessageSquare,
  Stethoscope,
  Shield,
  Clock,
  Users,
  Star,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

type LandingPageProps = {
  onNavigate: (page: string) => void;
};

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: Calendar,
      title: "Agendamento Fácil",
      description: "Agende consultas com médicos especializados em poucos cliques",
    },
    {
      icon: MessageSquare,
      title: "Chat com IA",
      description: "Tire dúvidas sobre saúde 24/7 com nosso assistente inteligente",
    },
    {
      icon: Stethoscope,
      title: "Triagem Inteligente",
      description: "Avaliação inicial de sintomas com recomendações personalizadas",
    },
    {
      icon: Shield,
      title: "100% Seguro",
      description: "Seus dados protegidos com criptografia de ponta",
    },
    {
      icon: Clock,
      title: "Atendimento Rápido",
      description: "Consultas online em minutos, sem filas de espera",
    },
    {
      icon: Users,
      title: "Médicos Qualificados",
      description: "Profissionais certificados e experientes ao seu dispor",
    },
  ];

  const stats = [
    { value: "50K+", label: "Pacientes Atendidos" },
    { value: "500+", label: "Médicos Especialistas" },
    { value: "4.9", label: "Avaliação Média" },
    { value: "24/7", label: "Suporte Disponível" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#3B82F6]/5 via-[#34D399]/5 to-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#3B82F6]/10 text-[#3B82F6] px-4 py-2 rounded-full">
                <Heart className="w-4 h-4" />
                <span>Sua saúde em primeiro lugar</span>
              </div>
              <h1 className="text-5xl">
                Cuidado com a saúde ao alcance das suas mãos
              </h1>
              <p className="text-muted-foreground">
                Conectamos você aos melhores médicos e oferecemos orientações de saúde
                inteligentes através de tecnologia de ponta. Cuide de sua saúde de forma
                simples, rápida e segura.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="gap-2" onClick={() => onNavigate("register")}>
                  Começar Agora
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate("doctors")}
                >
                  Encontrar Médicos
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br from-[#3B82F6] to-[#34D399]"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
                    ))}
                  </div>
                  <p className="text-muted-foreground">50.000+ usuários satisfeitos</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6] to-[#34D399] rounded-3xl blur-3xl opacity-20" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjA2NjA4OTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Healthcare Technology"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-[#3B82F6]">{stat.value}</div>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2>Por que escolher o Lifyu?</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
              Oferecemos uma experiência completa de telemedicina com tecnologia de ponta
              e profissionais qualificados
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#34D399] flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#3B82F6]/5 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2>Como funciona</h2>
            <p className="text-muted-foreground mt-2">
              Apenas 3 passos para começar a cuidar da sua saúde
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Crie sua conta",
                description: "Cadastre-se gratuitamente em menos de 2 minutos",
              },
              {
                step: "2",
                title: "Escolha um médico",
                description: "Navegue por especialistas e escolha o melhor para você",
              },
              {
                step: "3",
                title: "Agende sua consulta",
                description: "Marque online ou tenha atendimento imediato",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#34D399] text-white flex items-center justify-center mx-auto mb-4">
                  <span>{item.step}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="text-muted-foreground mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-[#3B82F6] to-[#34D399] text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-white mb-4">Pronto para cuidar da sua saúde?</h2>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Junte-se a milhares de pessoas que já estão cuidando da saúde de forma
                inteligente e conveniente
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 bg-white text-[#3B82F6] hover:bg-white/90"
                  onClick={() => onNavigate("register")}
                >
                  Cadastrar Gratuitamente
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-white text-white hover:bg-white/10"
                  onClick={() => onNavigate("chat")}
                >
                  Falar com IA Agora
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#34D399] rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-[#3B82F6]">Lifyu</span>
              </div>
              <p className="text-muted-foreground">
                Cuidando da sua saúde com tecnologia e dedicação
              </p>
            </div>
            <div>
              <h4 className="mb-4">Serviços</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="hover:text-[#3B82F6] cursor-pointer">Telemedicina</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Chat com IA</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Triagem</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Agendamento</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Empresa</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="hover:text-[#3B82F6] cursor-pointer">Sobre nós</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Carreiras</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Blog</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Contato</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="hover:text-[#3B82F6] cursor-pointer">Privacidade</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Termos</li>
                <li className="hover:text-[#3B82F6] cursor-pointer">Segurança</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>© 2025 Lifyu. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
