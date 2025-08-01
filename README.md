# Portfólio Profissional - CV

Um site portfólio profissional moderno e responsivo, desenvolvido com React e Tailwind CSS, focado em carreira administrativa/logística.

## 🚀 Características

- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Modo Escuro/Claro**: Toggle entre temas para melhor experiência do usuário
- **Animações Suaves**: Utilizando Framer Motion para transições elegantes
- **Geração de PDF**: Download automático do currículo em PDF
- **Performance Otimizada**: Carregamento rápido e experiência fluida

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **Tailwind CSS** - Framework CSS utilitário
- **React Router DOM** - Navegação entre páginas
- **Framer Motion** - Animações e transições
- **React Icons** - Ícones modernos
- **jsPDF** - Geração de PDF
- **HTML2Canvas** - Captura de elementos HTML

## 📄 Estrutura do Site

### Páginas Principais:
- **Home** - Apresentação pessoal e call-to-actions
- **Sobre** - Informações pessoais, formação e valores
- **Experiência** - Timeline profissional detalhada
- **Cursos** - Certificações e trilha de aprendizado
- **Habilidades** - Competências técnicas e comportamentais
- **Contato** - Formulário e informações de contato

### Funcionalidades:
- ✅ Navegação responsiva com menu mobile
- ✅ Tema escuro/claro persistente
- ✅ Animações de entrada e hover
- ✅ Formulário de contato funcional
- ✅ Download de CV em PDF
- ✅ Links para redes sociais
- ✅ Design moderno e profissional

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação
1. Clone o repositório ou baixe os arquivos
2. Navegue até a pasta do projeto
3. Instale as dependências:
```bash
npm install
```

### Executar em Desenvolvimento
```bash
npm start
```
O site estará disponível em `http://localhost:3000`

### Build para Produção
```bash
npm run build
```

## 📝 Personalização

### Dados Pessoais
Edite o arquivo `src/data/portfolioData.js` para personalizar:
- Informações pessoais
- Experiências profissionais
- Formação acadêmica
- Cursos e certificações
- Habilidades técnicas e comportamentais

### Cores e Tema
As cores podem ser personalizadas no arquivo `tailwind.config.js`:
- Cores primárias
- Cores do modo escuro
- Animações customizadas

### Componentes
Todos os componentes estão organizados em:
- `src/components/` - Componentes reutilizáveis
- `src/pages/` - Páginas principais
- `src/contexts/` - Contextos React (tema)
- `src/utils/` - Utilitários (geração de PDF)

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:
- **Desktop**: Layout completo com sidebar
- **Tablet**: Layout adaptado com navegação colapsável
- **Mobile**: Menu hambúrguer e layout vertical

## 🎨 Design System

### Tipografia
- Fonte principal: Inter (Google Fonts)
- Hierarquia clara de títulos
- Espaçamento consistente

### Cores
- **Primária**: Azul (#3B82F6)
- **Secundária**: Cinza neutro
- **Acentos**: Verde, vermelho, roxo para categorias

### Componentes
- Cards com sombras suaves
- Botões com estados hover/focus
- Formulários com validação visual
- Barras de progresso animadas

## 📊 Funcionalidades Avançadas

### Geração de PDF
- Utiliza jsPDF para criar currículo em PDF
- Layout profissional e bem formatado
- Inclui todas as informações do portfólio
- Download automático com nome personalizado

### Animações
- Entrada suave dos elementos
- Hover effects nos cards
- Transições de página
- Loading states

### SEO e Performance
- Meta tags otimizadas
- Lazy loading de imagens
- Código otimizado para produção
- PWA ready

## 🔧 Manutenção

### Atualizações de Conteúdo
1. Edite `portfolioData.js` com novas informações
2. Adicione novas experiências, cursos ou habilidades
3. Atualize foto de perfil e links sociais

### Melhorias Futuras
- [ ] Integração com CMS
- [ ] Blog integrado
- [ ] Galeria de projetos
- [ ] Testimonials
- [ ] Analytics integrado

## 📞 Suporte

Para dúvidas ou sugestões sobre o código:
- Verifique a documentação das bibliotecas utilizadas
- Consulte os comentários no código
- Teste em diferentes dispositivos e navegadores

---

**Desenvolvido com ❤️ usando React e Tailwind CSS**