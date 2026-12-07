---
title: "POP003 — Bloqueio de chamados e propriedade"
description: "Procedimento operacional padrão POP003: Bloqueio de chamados e propriedade (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - OTRS
  - Revisão concluída
---

# POP003 — Bloqueio de chamados e propriedade

<div class="pop-meta-bar">
  <span class="pop-code">POP003</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Assumir a propriedade do atendimento e acompanhar as notificações de atualização.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Chamado correto identificado.

Permissão de atuação na fila e escopo conferido no catálogo.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 13.

## 5 Execução

1. Abrir o chamado que será atendido e conferir seu proprietário atual.
2. No menu Outros, selecionar Bloquear para assumir o chamado quando a atuação exigir essa propriedade.
3. Conferir se o chamado ficou bloqueado no analista responsável.
4. Classificar o serviço e iniciar a tratativa efetiva.
5. Acompanhar o cadeado e seus indicadores de atualização ou pendência expirada.
6. Ao dividir para outra fila, seguir a orientação específica de proprietário constante do catálogo; nem todo filho deve ser bloqueado no analista que dividiu.

## 6 Validação e encerramento

Proprietário compatível com quem executa a atividade.

Histórico e notificações consultados durante o atendimento.

## 7 Exceções e limites

Chamados divididos para filas que trabalham com distribuição própria podem permanecer sem bloqueio individual até a atuação da equipe.

Não assumir chamado em tratamento por outro analista sem combinar a transferência.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0006 — Bloquear chamados OTRS.pdf`
- `F0007 — Bloqueio de chamados OTRS.pdf`
- `F0037 — Bloquear chamados OTRS.docx`

**Alterações nesta revisão:** Separados bloqueio, classificação e divisão para evitar instruções repetidas e contraditórias.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
