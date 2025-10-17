import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Bot, User, Clock, Heart, Sparkles, AlertCircle } from "lucide-react";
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

    // Simulate AI response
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
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#34D399] flex items-center justify-center">
              <Bot className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h1>Chat com IA</h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#34D399]" />
                <span className="text-muted-foreground">Online • Assistente Lifyu</span>
              </div>
            </div>
            <Badge
              variant="secondary"
              className="bg-[#3B82F6]/10 text-[#3B82F6] gap-1"
            >
              <Sparkles className="w-3 h-3" />
              IA
            </Badge>
          </div>
        </div>

        {/* Chat Messages */}
        <Card className="flex-1 border-border mb-6 flex flex-col overflow-hidden">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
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
                    <div
                      className={`p-4 rounded-2xl ${
                        message.sender === "user"
                          ? "bg-[#3B82F6] text-white ml-auto"
                          : "bg-muted"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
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
                    </div>
                    <div
                      className={`flex items-center gap-1 mt-1 text-muted-foreground ${
                        message.sender === "user" ? "justify-end" : ""
                      }`}
                    >
                      <Clock className="w-3 h-3" />
                      <span>{message.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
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
