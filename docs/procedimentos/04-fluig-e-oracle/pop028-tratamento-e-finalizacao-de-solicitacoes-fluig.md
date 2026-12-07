---
title: "POP028 — Tratamento e finalização de solicitações Fluig"
description: "Procedimento operacional padrão POP028: Tratamento e finalização de solicitações Fluig (Fluig e Oracle)."
tags:
  - Fluig e Oracle
  - OTRS
  - Oracle
  - Fluig
  - Revisão concluída
---

# POP028 — Tratamento e finalização de solicitações Fluig

<div class="pop-meta-bar">
  <span class="pop-code">POP028</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Fluig e Oracle</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Vincular solicitação Fluig, execução técnica e conclusão do chamado sem perder rastreabilidade.

## 2 Aplicação e responsabilidades

Service Desk na triagem, N1 Oracle e responsáveis pelo workflow ou pela execução especializada.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Processo, etapa, aprovadores e ticket OTRS identificados.

Acesso à tarefa Fluig correspondente.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 28.

## 5 Execução

1. Abrir o chamado, conferir o cliente e classificar conforme a solicitação.
2. Abrir o processo Fluig e verificar as aprovações e o escopo solicitado.
3. Realizar o atendimento do N1 e dividir atividades para executores quando o catálogo exigir.
4. Monitorar os filhos e conferir o resultado antes da conclusão da etapa dependente.
5. Assumir a tarefa no momento permitido pelo workflow e registrar o número OTRS em Nr. Requisição e Observações conforme os campos do processo.
6. Conferir os dados e enviar a tarefa para a etapa correta.
7. Registrar no ticket o resultado do processo e responder ao solicitante.
8. Encerrar o chamado com estado do N1 adequado ao resultado.

## 6 Validação e encerramento

Ticket, processo e tarefas relacionados.

Não concluir Fluig enquanto atividade dependente permanecer sem tratamento.

## 7 Exceções e limites

Assumir uma tarefa e concluir uma tarefa são ações diferentes; respeitar a etapa do workflow.

Se houver divergência entre conclusão OTRS e processo Fluig, reconciliar antes de encerrar ambos.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0004 — Assumir Tarefa Fluig.docx`
- `F0035 — Assumir Tarefa Fluig.docx`
- `F0053 — Finalizar Fluig.docx`
- `F0055 — POP - Assumir Tarefa Fluig.docx`
- `F0087 — Finalizar Fluig.pdf`
- `F0112 — POP - Assumir Tarefa Fluig.pdf`
- `F0130 — Procedimento para Tratamento de Tarefa Fluig.pdf`

**Alterações nesta revisão:** Consolidados os materiais Assumir, POP e Finalizar em um fluxo completo.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
