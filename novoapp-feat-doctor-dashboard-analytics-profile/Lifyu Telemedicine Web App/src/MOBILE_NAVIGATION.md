# Sistema de Navegação Mobile - Lifyu

## 📱 Visão Geral

O aplicativo Lifyu agora possui um sistema de navegação dedicado para dispositivos móveis, usando um menu inferior futurista e intuitivo.

## 🎯 Comportamento

### Desktop
- **Navbar superior** sempre visível (exceto em login/register)
- **Sidebar lateral** nos dashboards com expansão ao hover
- Menu completo com todas as opções

### Mobile
- **Landing Page**: Navbar superior tradicional
- **Após Login**: Menu inferior futurista (sem navbar superior)
- **Navegação fluida** com indicadores visuais e animações

## 🚀 Componentes Principais

### FuturisticNav (`/components/ui/futuristic-nav.tsx`)
Menu inferior moderno com:
- Animações suaves usando motion/react
- Indicador visual de página ativa
- Gradiente de fundo animado
- Tooltips ao hover
- 6 itens de navegação

### MobileLayout (`/components/MobileLayout.tsx`)
Wrapper que gerencia:
- Menu inferior apenas em mobile
- Diferentes configurações para paciente e médico
- Integração com sistema de roteamento

## 📋 Itens de Navegação

### Para Pacientes
1. **Home** - Dashboard principal
2. **Médicos** - Busca de profissionais
3. **Chat IA** - Assistente virtual
4. **Triagem** - Avaliação de sintomas
5. **Saúde** - Artigos e informações
6. **Perfil** - Dados pessoais

### Para Médicos
1. **Home** - Dashboard profissional
2. **Agenda** - Consultas agendadas
3. **Pacientes** - Lista de pacientes
4. **Relatórios** - Estatísticas
5. **Saúde** - Informações médicas
6. **Perfil** - Dados profissionais

## 🎨 Design

- **Cores**: Gradientes do tema Lifyu (#3B82F6 → #34D399)
- **Posição**: Fixo na parte inferior com 24px de margin bottom
- **Background**: Branco com backdrop blur
- **Animações**: Spring physics para transições naturais
- **Tamanho**: Adaptativo, responsivo a toque

## ✅ Espaçamento

Todas as páginas possuem `pb-24 md:pb-8` para garantir que o conteúdo não fique oculto sob o menu em mobile.

## 🔧 Tecnologias

- **motion/react**: Animações suaves
- **lucide-react**: Ícones consistentes
- **Tailwind CSS**: Estilização responsiva
- **TypeScript**: Type safety completo
