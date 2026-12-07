---
title: "Sobre o Projeto"
description: "História e arquitetura do projeto de passagem de bastão da Central de Serviços organizado por Alex Sandro."
---

# Sobre o projeto de passagem de bastão

**Autor:** Alex Sandro  
**Frente:** Service Desk N1 e N2 (OTRS/Ligero, Microsoft 365, Oracle, Fluig, IAM e BI)

Este projeto nasceu na minha saída da operação. Durante o tempo em que atuei na Central de Serviços, grande parte do conhecimento do dia a dia estava espalhada entre arquivos Word antigos, planilhas de catálogo, apresentações de workshop e mensagens de equipe. Quem entrava no time dependia de perguntar para colegas mais antigos qual fila escolher, quando dividir um chamado filho ou por que um ticket do Fluig não podia ir para `Pendente Usuário`.

Antes de encerrar o ciclo na equipe, juntei tudo o que havia produzido e organizei em um pacote único de passagem de bastão para que novos analistas conseguissem assumir os atendimentos sem depender da memória de quem saiu.

## O que foi entregue na operação

1. **48 Procedimentos Operacionais Padrão (POPs):** reestruturei e padronizei os procedimentos em sete áreas (Gestão de Chamados, Identidades e Acessos, Microsoft 365 e Compliance, Fluig e Oracle, Data Science e BI, Sistemas e Infraestrutura, Referências e Treinamento). Todos seguem a mesma ordem de leitura: objetivo, responsabilidades, requisitos prévios, classificação no catálogo, passos de execução, validação e exceções.
2. **Conferência linha a linha com o Catálogo v5.0:** cada POP foi comparado com a planilha oficial do Catálogo de Serviços Versão 5.0. Em 36 procedimentos a documentação fechou sem divergência. Nos outros 12, mantive um aviso explícito no topo apontando o que ainda precisava de confirmação do dono do processo ou teste em produção, como o conflito entre regra de Fluig e criação automática de e-mail.
3. **Capacitação e workshops:** o pacote incluiu o guia de introdução ao OTRS/Ligero em 22 seções, os slides do workshop para analistas N1 e N2, o formulário modelo `FOR001` para solicitações de acesso ao EPM e 19 videoaulas gravadas para cobrir OTRS, Oracle, Processos e Outlook.

## Como o acervo virou este portal

Para apresentar o trabalho como portfólio sem depender de downloads de Word, Excel e PDF, montei um pipeline em Python que extrai o conteúdo direto dos arquivos originais e gera páginas em Markdown para o MkDocs Material.

- **Sanitização dos dados:** removi nomes de analistas e coordenadores, empresas parceiras, endereços de e-mail, URLs internas e termos próprios da instituição, mantendo as ferramentas reais de mercado (`OTRS/Ligero`, `Microsoft 365`, `Fluig`, `Oracle ERP/EPM/CRM`, `Power BI`, `Check Point VPN`, `Active Directory`, `Horacius`, `Leankeep`). O script `scripts/audit_sanitization.py` verifica todos os arquivos gerados a cada build.
- **Catálogo v5.0 pesquisável:** os 375 itens da Visão Usuário (N1), os 28 procedimentos gerais e as 1.800 classificações de Incidente e Requisição foram convertidos em uma tela com busca e filtros combinados, ligando os serviços aos respectivos POPs.
- **Formato de trilha:** a página inicial organiza o material em sequência de onboarding com seis etapas e seis módulos de estudo, além de flashcards e quiz situacional no módulo final do workshop.
- **Videoaulas:** os 19 arquivos `.mp4` originais mostram telas do ambiente interno e não são publicados aqui; o portal traz a grade completa com os links para os POPs correspondentes.

## Ferramentas usadas no portal

| Camada | Escolha técnica | Uso |
| --- | --- | --- |
| Documentação estática | MkDocs e Material for MkDocs | Geração das páginas HTML, busca local e tabelas |
| Extração e sanitização | Python 3 (`zipfile` e `ElementTree`) | Leitura dos 51 arquivos Word e 6 abas do Excel sem dependências externas |
| Conferência de sigilo | `scripts/audit_sanitization.py` | Verificação automática antes do build |
| Interatividade | JavaScript sem frameworks e CSS próprio | Trilha de progresso, explorador do Catálogo v5.0, flashcards e quiz |
| Publicação | GitHub Actions (`mkdocs build --strict`) | Validação de links e deploy no GitHub Pages |

---

[Voltar para a página inicial](index.md) · [Abrir Catálogo de Serviços v5.0](catalogo/index.md)
