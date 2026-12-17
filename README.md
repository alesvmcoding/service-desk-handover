# Service Desk Handover | Base Operacional e Passagem de Bastão

![MkDocs Material](https://img.shields.io/badge/MkDocs-Material-526CFE?style=for-the-badge&logo=materialformkdocs&logoColor=white)
![ITIL](https://img.shields.io/badge/ITIL-Service%20Desk-0A66C2?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
![Python](https://img.shields.io/badge/Python-Scripts-3776AB?style=for-the-badge&logo=python&logoColor=white)
![POPs](https://img.shields.io/badge/POPs-48%20Procedimentos-success?style=for-the-badge)

Documentação construída com **MkDocs Material** para consolidar a passagem de bastão de uma Central de Serviços (N1 e N2), reunindo **48 Procedimentos Operacionais Padrão (POPs)**, **Catálogo de Serviços v5.0 pesquisável**, **trilha de onboarding** e **workshops com quiz**.

- **Repositório:** [alesvmcoding/service-desk-handover](https://github.com/alesvmcoding/service-desk-handover)
- **Portal (GitHub Pages):** https://alesvmcoding.github.io/service-desk-handover/

> **Nota de privacidade:** Esta versão de portfólio foi sanitizada. Nomes reais, empresas parceiras, e-mails, URLs internas e termos da instituição foram substituídos por equivalentes corporativos neutros. Permanecem as ferramentas reais de trabalho (`OTRS/Ligero`, `Microsoft 365`, `Fluig`, `Oracle ERP/EPM/CRM`, `Power BI`, `Check Point VPN`, `Active Directory` e IAM).

## Conteúdo do portal

- **Home em formato de curso:** trilha de onboarding em 6 etapas com progresso salvo no navegador e 6 módulos de estudo.
- **48 POPs em 7 áreas:** Gestão de Chamados (14), Identidades e Acessos (10), Microsoft e Compliance (7), Fluig e Oracle (4), Data Science e BI (7), Sistemas e Infraestrutura (4), Referências e Treinamento (2).
- **Auditoria contra o Catálogo v5.0:** 36 POPs com revisão concluída e 12 POPs com pontos abertos para validação operacional.
- **Catálogo v5.0 interativo:** 375 itens na Visão Usuário (N1), 28 Procedimentos Gerais/Workshops e 1.800 árvores de classificação (`396` Incidentes e `1.404` Requisições), com filtros combinados e links diretos para os POPs.
- **Workshops e Trilhas:** Introdução ao OTRS/Ligero (22 seções), Workshop N1/N2 com 8 flashcards e quiz de 8 questões, mais o índice das 19 videoaulas originais.
- **Modelo:** `FOR001`, questionário de acesso ao EPM.

## Estrutura do projeto

```text
service-desk-handover/
├── .github/workflows/deploy.yml   # Build --strict, verificação de links e deploy no GitHub Pages
├── docs/
│   ├── index.md                   # Capa do curso, trilha de onboarding e módulos
│   ├── sobre-o-projeto.md         # Contexto e histórico do projeto (Alex Sandro)
│   ├── guia-e-manual/             # Guia de passagem de bastão, trilha e manual
│   ├── procedimentos/             # 48 POPs em 7 pastas + índice + FOR001
│   ├── catalogo/                  # Explorador v5.0, estados e governança
│   ├── workshops-e-treinamentos/  # Introdução OTRS, Workshop com Quiz e grade de aulas
│   └── assets/                    # CSS, JS, JSONs, catalogo-data.js e SVGs
├── scripts/
│   └── verify_links.py            # Verifica todos os links internos do HTML compilado
├── mkdocs.yml
└── requirements.txt
```

> Os scripts locais de extração e auditoria de sanitização (`scripts/build_content.py` e `scripts/audit_sanitization.py`) permanecem intencionalmente fora do controle de versão via `.gitignore` por privacidade.

## Como rodar localmente

```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# Linux/macOS:
# source .venv/bin/activate

pip install -r requirements.txt
mkdocs build --strict
python scripts/verify_links.py
mkdocs serve
```

Acesse `http://127.0.0.1:8000` no navegador. Com `use_directory_urls: false`, também é possível abrir `site/index.html` diretamente no navegador sem servidor.

## Publicação no GitHub Pages

1. Em **Settings → Pages → Build and deployment**, escolha **GitHub Actions**.
2. A cada push na branch `main` ou `master`, o workflow `.github/workflows/deploy.yml` roda `mkdocs build --strict`, executa `python scripts/verify_links.py` e publica a pasta `site/` em `https://alesvmcoding.github.io/service-desk-handover/`.

---

Organizado por **Alex Sandro**.
