---
title: "POP049 — Entrada de novo colaborador e integração com RH"
description: "Procedimento operacional padrão POP049: Entrada de novo colaborador e integração com RH (Fluig e Oracle)."
tags:
  - Fluig e Oracle
  - OTRS
  - Microsoft 365
  - Oracle
  - Fluig
  - Pendência de validação
---

# POP049 — Entrada de novo colaborador e integração com RH

<div class="pop-meta-bar">
  <span class="pop-code">POP049</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Fluig e Oracle</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Confirmar com RH e IAM quando a concessão automática substitui a intervenção manual e como se relaciona à exigência de Fluig da linha 22.

## 1 Objetivo

Conferir o cadastro do novo colaborador e acompanhar a integração antes de concluir a solicitação de acesso.

## 2 Aplicação e responsabilidades

Service Desk na triagem, N1 Oracle e responsáveis pelo workflow ou pela execução especializada.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Solicitação de ingresso autorizada e processo Fluig relacionado quando aplicável.

Nome, vínculo e data de admissão confirmados com o RH.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 22: ADM EXCHANGE - (e-mail) — Criação de e-mail.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Não.
- **Catálogo 5.0, Visão Usuário N1, linha 84: Horacius — Concessão dos acessos.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Abrir o chamado de ingresso, conferir o cliente e a solicitação aprovada.
2. Verificar se o RH realizou o cadastro ou a carga no Protheus.
3. Pesquisar a pessoa no Gestão de Acessos e no Horacius antes de criar qualquer cadastro manual.
4. Se o cadastro não estiver disponível, registrar a dependência do RH ou da integração e manter o acompanhamento com responsável e próximo passo.
5. Quando a pessoa estiver disponível, conferir a concessão integrada do e-mail e os demais acessos do escopo autorizado.
6. Para falha de identificador, relacionar a tarefa e encaminhar a correção à equipe SGU; reprocessar apenas após retorno e conforme o fluxo autorizado.
7. Acompanhar os filhos e ativos solicitados antes de concluir a etapa Fluig.
8. Registrar número OTRS nos campos da tarefa Fluig e informar o resultado ao solicitante.

## 6 Validação e encerramento

Vínculo de RH, cadastro IAM, tarefas e ticket reconciliados.

Sem conta duplicada ou tarefa encerrada apenas para ocultar erro.

## 7 Exceções e limites

O POP de 2024 descreve concessão manual, enquanto o material posterior descreve integração automática de colaboradores. Usar POP023 para a decisão de provisionamento e não repetir a concessão indiscriminadamente.

Dependência de RH ou integração não equivale a falta de retorno do usuário.

!!! note "Observação de auditoria documental"
    Confirmar com RH e IAM quando a concessão automática substitui a intervenção manual e como se relaciona à exigência de Fluig da linha 22.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0206 — Procedimentos/Fluig/POP - Criação colaborador IURD.pdf`
- `F0051 — concessão_ativo_e_mail.docx`

**Alterações nesta revisão:** Recuperado procedimento exclusivo do ZIP antigo. Atualizadas classificação por serviço, rastreabilidade e tratamento do conflito de ID.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
