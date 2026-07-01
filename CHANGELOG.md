# Changelog — Jax Orion Portfolio

Todas as mudanças significativas nesse projeto serão documentadas nesse arquivo.

---

## [1.1.0] - 2026-06-30

### 🎨 Melhorias de Design

**Design Tokens Expandidos:**
- ✅ Adicionados tokens de cores adicionais (`--color-dark`, `--color-pill-bg`, `--color-pill-border`)
- ✅ Sistema de tipografia documentado com variáveis (`--font-h1`, `--font-h2`, `--font-body`, etc.)
- ✅ Sistema de border-radius padronizado (`--radius-card`, `--radius-pill`, `--radius-small`)
- ✅ Expanded spacing system com `--gap-card`, `--gap-small`, `--max-width`
- ✅ Shadow system elevado com `--shadow-card-hover` para melhor feedback visual

**Tipografia Refinada:**
- ✅ H1: 50px, weight 500, line-height 45px, letter-spacing -3px
- ✅ H2: 38px, weight 500, line-height 38px, letter-spacing -1.9px
- ✅ H3: 24px, weight 500, line-height 1.3, letter-spacing -1px
- ✅ Body: 16px, weight 400, line-height 1.6, letter-spacing -0.01em
- ✅ Small: 14px, weight 400, line-height 1.2, letter-spacing -0.01em

### ✨ Animações Melhoradas

**Transições com Cubic-Bezier:**
- ✅ Service cards: 0.4s cubic-bezier(0.4, 0, 0.2, 1) com scale hover
- ✅ Project cards: 0.4s + scale(1.01) no hover
- ✅ Project images: 0.5s com scale(1.08) no hover
- ✅ Testimonial cards: 0.4s com translateY(-6px) suave
- ✅ Pricing cards: 0.4s cubic-bezier com featured state

**Melhorias de Hover:**
- ✅ Service cards: `translateY(-8px) scale(1.02)`
- ✅ Project cards: `translateY(-8px) scale(1.01)`
- ✅ Todos os cards usam `--shadow-card-hover` consistentemente

### 📚 Documentação

- ✅ Criado `TECHNICAL_DOCS.md` com especificações completas do projeto
- ✅ Design system documentado (cores, tipografia, espaçamento, sombras)
- ✅ Estrutura de seções mapeada
- ✅ Animações e interações especificadas
- ✅ Responsividade documentada
- ✅ Deployment instructions incluídas

### 🔧 Refatorações de Código

- ✅ CSS tokens refatorados para variáveis CSS reutilizáveis
- ✅ Border-radius centralizado em tokens
- ✅ Shadows sistema com níveis de elevação
- ✅ Transições com easing functions mais suaves
- ✅ Gradientes documentados com variáveis

---

## [1.0.0] - 2026-06-29

### ✨ Features Iniciais

- ✅ Clone completo do Jax Orion portfolio
- ✅ 11 seções principais implementadas
- ✅ Responsividade mobile-first
- ✅ Animações de scroll reveal
- ✅ Modais funcionais (booking, biografia)
- ✅ Accordion FAQ
- ✅ Carrossel de testemunhas
- ✅ Formulários de newsletter e contato
- ✅ Navbar fixa no bottom
- ✅ Design system com CSS custom properties

### 🚀 Deployment

- ✅ GitHub repository criado
- ✅ Deploy inicial em main branch
- ✅ GitHub Pages configurado

---

## Roadmap Futuro

- [ ] Melhorias de acessibilidade (ARIA labels, keyboard navigation)
- [ ] Suporte a temas dark/light
- [ ] Performance otimization (lazy loading aprimorado)
- [ ] Integração com backend (Formspree, EmailJS)
- [ ] Analytics (Google Analytics)
- [ ] SEO enhancements (meta tags, schema.org)
- [ ] PWA suporte (service workers)

---

**Última atualização:** 2026-06-30  
**Versão Atual:** 1.1.0  
**Status:** Production Ready ✅
