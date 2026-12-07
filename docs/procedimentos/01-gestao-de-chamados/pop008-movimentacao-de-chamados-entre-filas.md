---
title: "POP008 — Movimentação de chamados entre filas"
description: "Procedimento operacional padrão POP008: Movimentação de chamados entre filas (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Oracle
  - Revisão concluída
---

# POP008 — Movimentação de chamados entre filas

<div class="pop-meta-bar">
  <span class="pop-code">POP008</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Movimentar apenas quando o fluxo do serviço permitir e preservar o contexto do atendimento.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Natureza de pai ou filho identificada.

Encaminhamento consultado no catálogo 5.0.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 7.

## 5 Execução

1. Conferir se o catálogo determina mover o chamado, dividir para outra fila ou apenas alterar o proprietário.
2. Registrar no histórico o motivo e o contexto da transferência.
3. Para chamado pai, usar a fila de destino prevista no catálogo. Nos casos de devolução ao Service Desk, consultar a orientação de estado antes da movimentação.
4. Para filho recebido indevidamente, registrar por que a fila não é responsável e indicar o destino correto quando conhecido; seguir o encerramento da fila executora para retorno ao pai.
5. Evitar transferências sucessivas sem contato entre as equipes.
6. Conferir que o chamado ficou com responsável e estado adequados após a movimentação.

## 6 Validação e encerramento

Motivo, origem, destino e próximo responsável rastreáveis.

Chamado não abandonado entre filas.

## 7 Exceções e limites

As regras específicas do catálogo para Oracle ou outras filas prevalecem sobre uma proibição genérica de mover.

Se o estado Novo não puder ser aplicado em uma devolução, solicitar orientação ao administrador em vez de improvisar.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0061 — Procedimento Gestão de Movimentação de Chamados.docx`
- `F0011 — Cartilha de Boas Práticas – Filas Executoras de Suporte de TI.docx`
- `F0040 — Cartilha de Boas Práticas – Filas Executoras de Suporte de TI - Comentários Coordenação da Central de Serviços.docx`
- `F0041 — Cartilha de Boas Práticas – Filas Executoras de Suporte de TI - Corrigido.docx`
- `F0042 — Cartilha de Boas Práticas – Filas Executoras de Suporte de TI..docx`
- `F0043 — Cartilha de Boas Práticas – Filas Executoras de Suporte de TI.docx`
- `F0150 — Procedimento Gestão de Movimentação de Chamados.pdf`

**Alterações nesta revisão:** Consolidadas as versões da cartilha. Comentários editoriais retirados e exceções de mover versus dividir explicitadas.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
