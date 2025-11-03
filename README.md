# 🌻 Projeto ONG Abraço Amigo

## 💡 Descrição

O site **Abraço Amigo** foi desenvolvido como parte da *Experiência Prática 4*, com foco em acessibilidade, versionamento e deploy profissional.  
A ONG tem como missão promover o bem-estar e a integração social da melhor idade, através de projetos de convivência, oficinas e ações voluntárias.

---

## 🎯 Objetivos da Entrega Final

Esta entrega consolida todo o projeto com:

- ✅ **Versionamento Profissional (Git/GitHub)**
- ✅ **Acessibilidade conforme WCAG 2.1 Nível AA**
- ✅ **Otimização para Produção (minificação e compressão)**
- ✅ **Documentação Técnica Completa (README e versionamento)**

---

## ⚙️ Tecnologias Utilizadas

- **HTML5** (estrutura semântica e acessível)
- **CSS3** (design responsivo, modo escuro e alto contraste)
- **JavaScript** (interatividade e alertas no cadastro)
- **Git & GitHub** (versionamento com GitFlow)
- **Ferramentas de Otimização** (minificação e compressão de imagens)

---

## 🧩 Estrutura do Projeto

ExperienciaPratica-4/
│
├── index.html
├── css/
│ └── style.css
├── js/
│ └── main.js
├── assets/
│ └── imagens/
│ ├── aula_de_musica.jpg
│ ├── aula_de_arte.jpg
│ ├── arte_terapia_idosos.jpg
│ ├── atividades-cognitivas.jpg
│ ├── doacao.jpg
│ ├── voluntariado_idosos.jpg
│ ├── voluntarios_com_idosos.jpg
│ └── idosos_sorrindo.jpg
└── README.md 


---

## 🚀 Como Rodar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU_USUARIO/ExperienciaPratica-3.git
   cd ExperienciaPratica-3

Execute localmente (exemplo com Python 3):
python -m http.server 8000

Depois, abra no navegador:
👉 http://localhost:8000

🌈 Acessibilidade (WCAG 2.1 AA)

Implementações realizadas:

Navegação completa por teclado (tab, enter, space)
Estrutura semântica com header, main, section, footer
Contraste mínimo de 4.5:1 em texto normal
Suporte a leitores de tela (aria-label, role, aria-live)
Modo escuro e alto contraste com alternância via botão
Alertas acessíveis com role="alert" e mensagens visuais


💬 Alertas no Formulário de Cadastro

O formulário de cadastro contém validação em JavaScript:
Exibe alerta de erro se houver campos vazios:
“Por favor, preencha todos os campos.”
Exibe alerta de sucesso quando o envio é concluído:
“Cadastro realizado com sucesso!”
Esses alertas aparecem tanto em alert() quanto visualmente na página (compatível com leitores de tela).


🌿 GitFlow e Versionamento

Estratégia utilizada:
main → código estável em produção
develop → desenvolvimento ativo
feature/* → novas funcionalidades (ex: feature/acessibilidade)
release/* → preparação de versão
hotfix/* → correções emergenciais


🧱 Commits Semânticos

Use mensagens claras, exemplo:
feat: adicionar validação de formulário de cadastro
fix: corrigir contraste de botão no modo escuro
docs: atualizar README com instruções de acessibilidade
chore: otimizar imagens e minificar CSS


📦 Otimização para Produção

Minificação de CSS, JS e HTML
Compressão de imagens
Fontes locais otimizadas
Estrutura leve e responsiva
Testado com Lighthouse (Acessibilidade + Performance)


🧪 Testes e Validações

✔ Testado em navegadores Chrome, Edge e Firefox
✔ Validação W3C de HTML e CSS
✔ Acessibilidade verificada com Lighthouse e NVDA
✔ Responsividade verificada em dispositivos móveis

☁️ Deploy

O deploy pode ser feito de forma simples via:
GitHub Pages (recomendado)
Vercel ou Netlify para publicação contínua

📋 Checklist de Entrega Final

Repositório GitHub público e organizado
Branches GitFlow (main, develop, features, release)
Histórico de commits semântico
Issues e milestones criadas
Acessibilidade (WCAG 2.1 Nível AA) implementado
Código minificado e imagens otimizadas
README completo e profissional


👩‍💻 Autora
Ana Cláudia de Sá
💬 Projeto desenvolvido para a disciplina Experiência Prática43 – Desenvolvimento Font-End para Web
📧 Contato: abracoamigo@gmail.com
