# 🔍 DOCUMENTAÇÃO TÉCNICA — Jax Orion Portfolio

> Clonagem baseada em [jaxorion.framer.website](https://jaxorion.framer.website/)

---

## 📊 Visão Geral do Projeto

**Tipo:** Portfolio de Freelancer — Web Designer & Developer  
**Construído com:** HTML5, CSS3, JavaScript Vanilla  
**Responsividade:** Mobile-first (Mobile, Tablet, Desktop)  
**Largura máxima:** 700px (centralizado)  
**Fontes:** Geist (Google Fonts)  
**Cor de fundo:** rgb(235, 236, 237) — Cinza Prata Claro

---

## 🎨 Design System

### Paleta de Cores
| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `rgb(235, 236, 237)` | Fundo global |
| `--color-black` | `rgb(0, 0, 0)` | Texto principal, botões |
| `--color-dark` | `rgb(10, 10, 10)` | Elementos escuros |
| `--color-white` | `rgb(255, 255, 255)` | Cards, nav |
| `--color-text-secondary` | `rgb(112, 112, 112)` | Subtítulos |
| `--color-green` | `rgb(6, 179, 0)` | Dot "Open slots" |

### Tipografia (Fonte: Geist)
| Elemento | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|
| H1 | 50px | 500 | 45px | -3px |
| H2 | 38px | 500 | 38px | -1.9px |
| H3 | 24px | 500 | 1.3 | -1px |
| Body | 16px | 400 | 1.6 | -0.01em |
| Small | 14px | 400 | 1.2 | -0.01em |

### Espaçamentos
- **Main gap:** 100px (desktop), 50px (mobile)
- **Card padding:** 30-40px
- **Card border-radius:** 20px
- **Pill radius:** 50px (nav, buttons)
- **Container max-width:** 700px

### Sombras
- **Nav:** `rgba(0, 0, 0, 0.25) 0px 5px 20px 0px`
- **Cards:** `rgba(0, 0, 0, 0.1) 0px 10px 20px 0px`
- **Cards Hover:** `rgba(0, 0, 0, 0.15) 0px 8px 30px 0px`

---

## 🗂️ Estrutura de Seções

### 1. **Header / Profile Bar** (Topo)
- Avatar circular (48px) com nome e cargo
- Indicador "3 Open slots" com dot verde pulsante
- Links sociais (Twitter, Instagram, LinkedIn)

### 2. **Hero Section**
```
├── Badge: "⭐⭐⭐⭐⭐ 100+ Satisfied Customers"
├── H1: "Bringing Your Digital Vision to Life"
├── Descrição
├── CTA Button: "View Plans & Pricing"
└── Marquee: Carousel de projetos mockup
```

### 3. **Services** (6 cards)
- Website Design
- App Design
- Framer Development
- Branding
- Pitch Decks
- Logos & Graphics

### 4. **Projects** (5 cards)
1. Sienna — Premium luxury brand
2. Growly — Growth-focused SaaS
3. Glidex — Streamlined collaboration
4. Aether Studio — Creative studio
5. VaultX — Blockchain & Web3

### 5. **Testimonials**
- 5+ depoimentos de clientes
- Avatares, nomes, cargo
- Comentários em itálico
- Rating ⭐⭐⭐⭐⭐

### 6. **My Process** (4 passos)
1. Discovery & Strategy
2. Design & Prototyping
3. Development & Implementation
4. Testing & Launch

### 7. **Pricing Plans** (3 planos)
- Starter — $2,500
- Professional — $5,000 (Most Popular)
- Enterprise — Custom

### 8. **My Toolkit** (5 ferramentas)
- Figma
- Framer
- Adobe Photoshop
- Adobe Illustrator
- Slack

### 9. **Frequently Asked Questions** (6 perguntas)
- Accordion funcionável
- Expand/collapse com animação

### 10. **Newsletter**
- Email input + Subscribe button
- Honeypot fields para anti-spam
- Marquee de logos

### 11. **Contact / Footer**
- Formulário de contato (nome, email, mensagem)
- Informações de contato (email, telefone)
- Links sociais
- Copyright

### 12. **Fixed Bottom Navigation**
```
🏠 Home | ✂️ Services | 🖼️ Projects | 💬 Testimonials | 💼 Toolkit | 🛡️ FAQ
+ CTA Button "Get started"
```

---

## ✨ Animações e Interações

### Scroll Reveal
- Elementos com `opacity: 0→1` + `translateY: 20px→0`
- Stagger entre elementos da mesma seção
- Ativado ao entrar no viewport

### Hover Effects
- **Cards:** `scale(1.05)` + sombra mais forte
- **Buttons:** Troca de texto interno (slide)
- **Social icons:** `scale(1.1)`

### Carrosséis
- Botões ◄ ► circulares pretos
- Transição smooth entre slides
- Auto-scroll com controle manual

### Animações Especiais
- **Green dot:** Pulse infinito (opacity 0.5→1)
- **CTA Button:** Texto desliza na horizontal ao hover
- **Bottom nav:** Glassmorphism com box-shadow

---

## 🧰 Dependências

```html
<!-- Tipografia -->
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&display=swap">

<!-- SVG Icons -->
Material Design Icons (via viewBox)

<!-- JavaScript (Vanilla) -->
- Smooth scroll navigation
- Modal toggle
- Accordion expand/collapse
- Carousel controls
- Form handling
- Newsletter signup (honeybot)
```

---

## 📱 Responsividade

| Breakpoint | Viewport | Comportamento |
|---|---|---|
| **Mobile** | < 810px | 1 coluna, navbar mobile |
| **Tablet** | 810px—1024px | 2-3 colunas |
| **Desktop** | > 1024px | Grid responsivo |

### Mobile Optimizations
- Gap entre seções: 50px
- Font sizes: clamp() para fluidez
- Cards em coluna única
- Botões com tamanho toque-friendly

---

## 🚀 Deployment

### GitHub Pages (Recomendado)
1. Settings → Pages
2. Source: Deploy from a branch → main
3. URL: `https://whysoliv6.github.io/kairus-site-v2`

### Alternativas
- **Netlify:** Deploy automático a cada push
- **Vercel:** CI/CD instantâneo
- **AWS S3 + CloudFront:** Escalabilidade

---

## 📋 Checklist de Funcionalidades

- [x] Hero Section com CTA
- [x] Services Grid (6 cards)
- [x] Projects Showcase (5 cards)
- [x] Testimonials Carousel
- [x] My Process (4 passos)
- [x] Pricing Plans
- [x] Toolkit (ferramentas)
- [x] FAQ Accordion
- [x] Newsletter Signup
- [x] Contact Form
- [x] Fixed Bottom Navigation
- [x] Responsivo (Mobile/Tablet/Desktop)
- [x] Animações de Scroll
- [x] Hover Effects
- [x] Smooth Scrolling

---

## 🔗 Links Relevantes

- **Site Original:** https://jaxorion.framer.website/
- **GitHub Repo:** https://github.com/whysoliv6/kairus-site-v2
- **GitHub Pages:** https://whysoliv6.github.io/kairus-site-v2

---

## 📝 Notas de Desenvolvimento

- Código sem dependências externas pesadas (HTML + CSS + Vanilla JS)
- Imagens via Framer CDN (framerusercontent.com)
- SVG inline para ícones de navegação
- CSS custom properties para fácil manutenção
- Animações com CSS puro (sem GSAP/Framer Motion)

---

**Última atualização:** 2024
**Status:** Production Ready ✅
