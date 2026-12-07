---
title: "POP009 — Estados do chamado e regras de encerramento"
description: "Procedimento operacional padrão POP009: Estados do chamado e regras de encerramento (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - OTRS
  - Revisão concluída
---

# POP009 — Estados do chamado e regras de encerramento

<div class="pop-meta-bar">
  <span class="pop-code">POP009</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Aplicar os estados de acompanhamento e os estados finais compatíveis com o nível de atendimento.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Fila e nível de atendimento identificados.

Catálogo 5.0, aba Status de Fechamento, disponível.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 8, 11.

No encerramento, observar a aba Status de Fechamento: estados de Solucionado 1º Nível e Direcionado para a Fila Executora são do N1; Fechado com Sucesso, Fechado sem Sucesso e Fechado com Solução de Contorno não são estados do N1.

## 5 Execução

1. Usar Novo para a entrada sem interação e Aberto para o registro inicial conforme o fluxo configurado.
2. Alterar para Em Atendimento ao iniciar efetivamente a tratativa.
3. Usar Pendente Follow-up para acompanhamento do Service Desk após encaminhamento; Pendente Usuário para aguardar informação do solicitante.
4. Utilizar Pendente Fornecedor quando houver dependência externa prevista. Pendente Operação não deve ser usado pelo N1.
5. Justificar Em Pausa com a referência da demanda de maior criticidade que motivou a interrupção.
6. Utilizar Atividade Agendada apenas no contexto de atividade interna permitido pelo procedimento, sem aplicar a incidentes.
7. Para encerrar, selecionar o estado por nível e resultado conforme a tabela de fechamento do catálogo atual.

## 6 Validação e encerramento

N1 direto: Solucionado 1º Nível com ou sem sucesso.

N1 após executor: Direcionado para a Fila Executora com ou sem sucesso.

N2 e demais executores: Fechado com Sucesso, Fechado sem Sucesso ou Fechado com Solução de Contorno, conforme resultado.

## 7 Exceções e limites

N1 não deve utilizar os três estados finais destinados às demais filas.

O efeito dos estados sobre contagem de SLA e retorno automático depende da configuração do OTRS. Confirmar com seu administrador, sem presumir suspensão organização.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0026 — Ciclo de Vida dos Chamados.docx`
- `F0027 — Ciclo de Vida dos Chamados.pdf`
- `F0060 — Procedimento de Utilização dos Status de Chamado.docx`
- `F0149 — Procedimento de Utilização dos Status de Chamado.pdf`

**Alterações nesta revisão:** Corrigida a redação ambígua de Fechado sem Sucesso para preservar a restrição de N1 expressa em Status de Fechamento D9.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
