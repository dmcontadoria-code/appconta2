import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Bot, User, Clock, Heart, Sparkles, AlertCircle, Stethoscope } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import ChatInput from "../ui/chat-input";

type ChatPageProps = {
  onNavigate: (page: string) => void;
};

type Message = {
  id: number;
  sender: "user" | "ai";
  content: string;
  timestamp: string;
  files?: { name: string; type: string }[];
};

export function ChatPage({ onNavigate }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "ai",
      content:
        "Olá! 👋 Sou o assistente de saúde do Lifyu. Como posso ajudá-lo hoje? Posso responder dúvidas sobre sintomas, medicamentos e cuidados gerais com a saúde.",
      timestamp: "09:00",
    },
  ]);

  const handleSendMessage = (messageText: string, files?: File[]) => {
    if (!messageText.trim() && (!files || files.length === 0)) return;

    const userMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      content: messageText,
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      files: files?.map((f) => ({ name: f.name, type: f.type })),
    };

    setMessages((prev) => [...prev, userMessage]);

    // TODO: Replace with actual AI service integration
    // Simulate AI response with delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        sender: "ai",
        content: generateAIResponse(messageText, files),
        timestamp: new Date().toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const generateAIResponse = (question: string, files?: File[]): string => {
    if (files && files.length > 0) {
      return `Recebi ${files.length} arquivo(s). Estou analisando o conteúdo... Para uma avaliação mais precisa, considere agendar uma consulta com um especialista.`;
    }

    const responses: { [key: string]: string } = {
      gripe:
        "Os sintomas comuns de gripe incluem febre, tosse, dor de garganta, dores musculares, fadiga e congestão nasal. É importante descansar, manter-se hidratado e consultar um médico se os sintomas persistirem por mais de 3 dias.",
      "dor de cabeça":
        "Para tratar dor de cabeça leve, você pode: 1) Descansar em ambiente escuro e silencioso, 2) Aplicar compressas frias na testa, 3) Manter-se hidratado, 4) Tomar analgésicos comuns como paracetamol. Se a dor for intensa ou persistente, consulte um médico.",
      pressão:
        "Pressão alta (hipertensão) ocorre quando a força do sangue contra as paredes das artérias é consistentemente alta. É importante monitorar regularmente, manter dieta saudável, praticar exercícios e seguir orientação médica.",
      dormir:
        "Dicas para dormir melhor: 1) Mantenha horários regulares, 2) Evite telas 1h antes de dormir, 3) Pratique relaxamento, 4) Mantenha o quarto escuro e fresco, 5) Evite cafeína à tarde.",
      febre:
        "Febre é uma elevação da temperatura corporal acima de 37,5°C. Para febres leves: descanse, beba bastante líquido e use compressas frias. Febre alta (acima de 39°C) ou persistente requer avaliação médica.",
      tosse:
        "A tosse pode ser seca ou com catarro. Mantenha-se hidratado, use umidificador de ar, evite irritantes como fumaça. Se persistir por mais de uma semana ou vier com outros sintomas, consulte um médico.",
    };

    const lowerQuestion = question.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerQuestion.includes(key)) {
        return response;
      }
    }

    return "Entendo sua preocupação. Para informações mais específicas sobre seu caso, recomendo agendar uma consulta com um de nossos especialistas. Posso ajudá-lo a encontrar um médico adequado?";
  };

  return (
    <div className="h-screen bg-background pb-24 md:pb-8 flex flex-col">
      <div className="flex-1 overflow-hidden flex flex-col max-w-5xl mx-auto w-full px-4 py-6">
        {/* Enhanced Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#34D399] flex items-center justify-center shadow-lg">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">Chat com IA</h1>
              <div className="flex items-center gap-2 mt-1">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-2 h-2 rounded-full bg-[#34D399]"
                />
                <span className="text-sm text-muted-foreground">Online • Assistente Lifyu</span>
              </div>
            </div>
            <Badge
              variant="secondary"
              className="bg-[#3B82F6]/10 text-[#3B82F6] gap-1.5 px-3 py-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              IA
            </Badge>
          </div>
          
          {/* Prominent Triage Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Button
              onClick={() => onNavigate("triagem")}
              className="w-full bg-gradient-to-r from-[#3B82F6] to-[#34D399] hover:from-[#3B82F6]/90 hover:to-[#34D399]/90 text-white shadow-lg h-12 gap-2 text-base font-semibold"
            >
              <Stethoscope className="w-5 h-5" />
              Gerar sugestão de triagem
            </Button>
          </motion.div>
        </motion.div>

        {/* Chat Messages with Animations */}
        <Card className="flex-1 border-border mb-6 flex flex-col overflow-hidden">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ 
                      duration: 0.3,
                      delay: index === messages.length - 1 ? 0 : 0,
                      ease: "easeOut"
                    }}
                    className={`flex gap-3 ${
                      message.sender === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <Avatar className="w-9 h-9 flex-shrink-0">
                      {message.sender === "ai" ? (
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-[#3B82F6] to-[#34D399] flex items-center justify-center">
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                      ) : (
                        <div className="w-full h-full rounded-full bg-muted flex items-center justify-center">
                          <User className="w-5 h-5 text-muted-foreground" />
                        </div>
                      )}
                      <AvatarFallback>
                        {message.sender === "ai" ? "IA" : "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`flex-1 max-w-[80%] ${
                        message.sender === "user" ? "items-end" : ""
                      }`}
                    >
                      <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1 }}
                        className={`p-4 rounded-2xl shadow-sm ${
                          message.sender === "user"
                            ? "bg-[#3B82F6] text-white ml-auto"
                            : "bg-muted"
                        }`}
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                        {message.files && message.files.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {message.files.map((file, idx) => (
                              <div
                                key={idx}
                                className={`text-sm p-2 rounded ${
                                  message.sender === "user"
                                    ? "bg-white/20"
                                    : "bg-background"
                                }`}
                              >
                                📎 {file.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                      <div
                        className={`flex items-center gap-1 mt-1.5 text-xs text-muted-foreground ${
                          message.sender === "user" ? "justify-end" : ""
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        <span>{message.timestamp}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </ScrollArea>
        </Card>

        {/* Disclaimer */}
        <Card className="mb-4 border-[#F59E0B] bg-[#F59E0B]/5">
          <CardContent className="p-3 flex gap-2">
            <AlertCircle className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
            <p className="text-muted-foreground">
              Este chat não substitui consulta médica. Em emergências, procure atendimento imediato.
            </p>
          </CardContent>
        </Card>

        {/* Chat Input */}
        <ChatInput
          onSendMessage={handleSendMessage}
          placeholder="Digite sua pergunta sobre saúde..."
        />
      </div>
    </div>
  );
}
