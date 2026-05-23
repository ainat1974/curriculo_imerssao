# Currículo Web Moderno

Site de currículo desenvolvido em **HTML + CSS + JavaScript puro** (sem frameworks ou bibliotecas externas), com design moderno inspirado em layouts de CV profissionais e voltado para a área de tecnologia.

## Recursos

- Layout em duas colunas (sidebar escura + conteúdo principal claro), inspirado no design de referência.
- **Tema claro / escuro** com persistência via `localStorage` e detecção automática da preferência do sistema.
- **Três gráficos animados** desenhados em Canvas / DOM (sem libs):
  - Barras horizontais com nível de proficiência por tecnologia.
  - Gráfico de rosca (donut) mostrando distribuição de tempo entre áreas.
  - Radar/teia mostrando competências por área de atuação.
- Animações on-scroll com `IntersectionObserver` (contadores, barras, gráficos).
- Timeline de experiência profissional, cards de formação e projetos.
- Tipografia Inter + JetBrains Mono e ícones do Font Awesome.
- 100% responsivo (desktop, tablet e mobile).
- Pronto para impressão (`@media print`).

## Como executar

Por ser apenas HTML/CSS/JS, basta abrir o arquivo `index.html` no navegador.

### Opção 1 — Abrir direto

Dê um clique duplo em `index.html` ou arraste o arquivo para o navegador.

### Opção 2 — Servidor local (recomendado)

```bash
# Python 3
python -m http.server 8000

# ou Node.js
npx serve .
```

Depois acesse `http://localhost:8000`.

## Estrutura de arquivos

```
curriculo_imerssao/
├── index.html      # Estrutura semântica do CV
├── styles.css      # Estilos, tema, animações e responsividade
├── script.js       # Gráficos, animações e troca de tema
└── README.md
```

## Como personalizar

- **Dados pessoais**: edite o conteúdo direto no `index.html` (nome, contato, experiências, formação, projetos).
- **Skills dos gráficos**: edite os arrays `skillsData`, `donutData` e `radarData` no topo do `script.js`.
- **Cores e tema**: ajuste as variáveis CSS em `:root` e `[data-theme="dark"]` no `styles.css`. As cores principais (`--accent`, `--accent-2`, `--accent-3`) controlam todos os gradientes do site.
- **Foto de perfil**: substitua o `<i class="fa-solid fa-code"></i>` dentro de `.avatar-inner` por uma `<img src="...">` para usar uma foto real.

## Tecnologias usadas

- HTML5 semântico
- CSS3 (variáveis, grid, flexbox, animações)
- JavaScript ES6+ (Canvas API, IntersectionObserver)
- [Font Awesome 6](https://fontawesome.com/) (via CDN, somente para ícones)
- [Google Fonts](https://fonts.google.com/) — Inter e JetBrains Mono

> Os dados são fictícios e estão prontos para serem substituídos pelas suas informações reais.
