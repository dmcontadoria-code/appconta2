import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Bell,
  Lock,
  Palette,
  Globe,
  Shield,
  Smartphone,
  Mail,
  Calendar,
  MessageSquare,
  Eye,
  EyeOff,
  Trash2,
  Download,
} from "lucide-react";

type SettingsPageProps = {
  onNavigate: (page: string) => void;
};

export function SettingsPage({ onNavigate }: SettingsPageProps) {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    appointments: true,
    reminders: true,
    marketing: false,
    aiSuggestions: true,
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showActivity: false,
    dataSharing: false,
    analyticsConsent: true,
  });

  const [appearance, setAppearance] = useState({
    darkMode: false,
    compactView: false,
    animations: true,
  });

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1>Configurações</h1>
          <p className="text-muted-foreground">
            Gerencie suas preferências e configurações da conta
          </p>
        </div>

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="notifications">
              <Bell className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Notificações</span>
            </TabsTrigger>
            <TabsTrigger value="privacy">
              <Shield className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Privacidade</span>
            </TabsTrigger>
            <TabsTrigger value="appearance">
              <Palette className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Aparência</span>
            </TabsTrigger>
            <TabsTrigger value="account">
              <Lock className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Conta</span>
            </TabsTrigger>
          </TabsList>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Notificações</CardTitle>
                <CardDescription>
                  Gerencie como você quer receber atualizações
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Channels */}
                <div>
                  <h4 className="mb-4">Canais de Notificação</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
                          <Mail className="w-5 h-5 text-[#3B82F6]" />
                        </div>
                        <div>
                          <Label>Email</Label>
                          <p className="text-muted-foreground">
                            Receba notificações por email
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, email: checked })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#34D399]/10 flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-[#34D399]" />
                        </div>
                        <div>
                          <Label>Notificações Push</Label>
                          <p className="text-muted-foreground">
                            Notificações no navegador/app
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.push}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, push: checked })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-[#F59E0B]" />
                        </div>
                        <div>
                          <Label>SMS</Label>
                          <p className="text-muted-foreground">
                            Mensagens de texto importantes
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.sms}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, sms: checked })
                        }
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Types */}
                <div>
                  <h4 className="mb-4">Tipos de Notificação</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label>Consultas e Agendamentos</Label>
                          <p className="text-muted-foreground">
                            Confirmações e lembretes
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.appointments}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, appointments: checked })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label>Lembretes de Saúde</Label>
                          <p className="text-muted-foreground">
                            Medicamentos e check-ups
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.reminders}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, reminders: checked })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label>Marketing e Novidades</Label>
                          <p className="text-muted-foreground">
                            Promoções e atualizações
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.marketing}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, marketing: checked })
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <Label>Sugestões da IA</Label>
                          <p className="text-muted-foreground">
                            Dicas personalizadas de saúde
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={notifications.aiSuggestions}
                        onCheckedChange={(checked) =>
                          setNotifications({ ...notifications, aiSuggestions: checked })
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Privacidade e Segurança</CardTitle>
                <CardDescription>
                  Controle quem pode ver suas informações
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Eye className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <Label>Perfil Visível</Label>
                        <p className="text-muted-foreground">
                          Permite que médicos vejam seu perfil
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={privacy.profileVisible}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, profileVisible: checked })
                      }
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <EyeOff className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <Label>Mostrar Atividade</Label>
                        <p className="text-muted-foreground">
                          Compartilhe seu histórico de consultas
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={privacy.showActivity}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, showActivity: checked })
                      }
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <Label>Compartilhamento de Dados</Label>
                        <p className="text-muted-foreground">
                          Para pesquisa e melhorias
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={privacy.dataSharing}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, dataSharing: checked })
                      }
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <Label>Análise e Estatísticas</Label>
                        <p className="text-muted-foreground">
                          Ajude a melhorar o Lifyu
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={privacy.analyticsConsent}
                      onCheckedChange={(checked) =>
                        setPrivacy({ ...privacy, analyticsConsent: checked })
                      }
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="mb-4">Segurança da Conta</h4>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Lock className="w-4 h-4" />
                      Alterar Senha
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Smartphone className="w-4 h-4" />
                      Autenticação em Dois Fatores
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Shield className="w-4 h-4" />
                      Sessões Ativas
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance">
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Aparência</CardTitle>
                <CardDescription>
                  Personalize a interface do aplicativo
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Palette className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label>Modo Escuro</Label>
                      <p className="text-muted-foreground">
                        Interface em tons escuros
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={appearance.darkMode}
                    onCheckedChange={(checked) =>
                      setAppearance({ ...appearance, darkMode: checked })
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label>Visualização Compacta</Label>
                      <p className="text-muted-foreground">
                        Mais informações na tela
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={appearance.compactView}
                    onCheckedChange={(checked) =>
                      setAppearance({ ...appearance, compactView: checked })
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <Label>Animações</Label>
                      <p className="text-muted-foreground">
                        Transições e efeitos visuais
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={appearance.animations}
                    onCheckedChange={(checked) =>
                      setAppearance({ ...appearance, animations: checked })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Tab */}
          <TabsContent value="account">
            <div className="space-y-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Dados da Conta</CardTitle>
                  <CardDescription>
                    Gerencie seus dados pessoais
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Download className="w-4 h-4" />
                    Exportar Dados
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Lock className="w-4 h-4" />
                    Atualizar Informações
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border border-[#EF4444]">
                <CardHeader>
                  <CardTitle className="text-[#EF4444]">Zona de Perigo</CardTitle>
                  <CardDescription>
                    Ações irreversíveis na sua conta
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 rounded-lg bg-[#EF4444]/5 border border-[#EF4444]/20">
                    <h4 className="text-[#EF4444] mb-2">Desativar Conta</h4>
                    <p className="text-muted-foreground mb-3">
                      Sua conta será temporariamente desativada. Você pode
                      reativá-la a qualquer momento.
                    </p>
                    <Button variant="outline" className="border-[#EF4444] text-[#EF4444]">
                      Desativar
                    </Button>
                  </div>
                  <div className="p-4 rounded-lg bg-[#EF4444]/5 border border-[#EF4444]/20">
                    <h4 className="text-[#EF4444] mb-2">Excluir Conta</h4>
                    <p className="text-muted-foreground mb-3">
                      Esta ação é permanente e não pode ser desfeita. Todos os
                      seus dados serão excluídos.
                    </p>
                    <Button
                      variant="destructive"
                      className="gap-2 bg-[#EF4444] hover:bg-[#DC2626]"
                    >
                      <Trash2 className="w-4 h-4" />
                      Excluir Conta
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <Card className="mt-6 border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h4>Alterações Salvas Automaticamente</h4>
                <p className="text-muted-foreground">
                  Suas preferências são salvas conforme você as altera
                </p>
              </div>
              <Button>Concluído</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
