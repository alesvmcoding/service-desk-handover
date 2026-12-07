---
title: "POP005 — Divisão de chamados para filas executoras"
description: "Procedimento operacional padrão POP005: Divisão de chamados para filas executoras (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Revisão concluída
---

# POP005 — Divisão de chamados para filas executoras

<div class="pop-meta-bar">
  <span class="pop-code">POP005</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Criar um chamado filho com escopo e fila corretos, mantendo o acompanhamento do chamado pai.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Triagem concluída e informações necessárias coletadas.

Fila, serviço e regra de proprietário consultados na visão N1 do catálogo.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 17.

## 5 Execução

1. Abrir o chamado pai e selecionar o artigo que contém a solicitação a encaminhar.
2. Escolher Dividir e utilizar a opção de chamado via Fone, conforme Procedimentos Gerais D17 do catálogo 5.0.
3. Conferir os dados herdados e ajustar Para a Fila, Serviço e Proprietário conforme a orientação do catálogo.
4. Registrar no texto a demanda específica, os testes realizados e as evidências úteis.
5. Conferir se o serviço está disponível e é coerente com a fila. Se não for, solicitar orientação antes de criar o filho.
6. Criar o chamado filho e registrar a vinculação com o pai.
7. Ativar Monitorar no filho e manter o pai em Pendente Follow-up quando esse for o fluxo aplicável.

## 6 Validação e encerramento

Filho vinculado ao pai, sem perda de contexto.

Fila e proprietário de acordo com o catálogo atual.

## 7 Exceções e limites

Se a orientação do catálogo determinar mover o chamado, não substituir automaticamente por divisão.

Em demandas com múltiplos sistemas, encaminhar apenas a parte pertinente a cada fila.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0046 — Como dividir um chamado.docx`
- `F0140 — Como dividir um chamado.pdf`
- `F0152 — Procedimento_Introducao_Analistas_OTRS.docx`

**Alterações nesta revisão:** Confirmada a divisão via Fone no catálogo 5.0. Removida a escolha de serviço apenas para viabilizar o encaminhamento.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
