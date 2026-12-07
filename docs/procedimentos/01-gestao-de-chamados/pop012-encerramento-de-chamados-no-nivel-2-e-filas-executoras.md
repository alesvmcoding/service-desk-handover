---
title: "POP012 — Encerramento de chamados no nível 2 e filas executoras"
description: "Procedimento operacional padrão POP012: Encerramento de chamados no nível 2 e filas executoras (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Fluig
  - Revisão concluída
---

# POP012 — Encerramento de chamados no nível 2 e filas executoras

<div class="pop-meta-bar">
  <span class="pop-code">POP012</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Registrar a solução do chamado filho e permitir o retorno correto pelo responsável do pai.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Atuação concluída e chamado sob propriedade do executor.

Evidências e resultado técnico disponíveis.

## 4 Classificação e encaminhamento

Aplicar o serviço do sistema correspondente na aba Catálogo - Tipo. Este procedimento de apoio não cria novo serviço, fila ou obrigação de Fluig.

No encerramento, observar a aba Status de Fechamento: estados de Solucionado 1º Nível e Direcionado para a Fila Executora são do N1; Fechado com Sucesso, Fechado sem Sucesso e Fechado com Solução de Contorno não são estados do N1.

## 5 Execução

1. Abrir o filho e conferir se está bloqueado no analista responsável.
2. Selecionar Fechar e escolher Fechado com Sucesso, Fechado sem Sucesso ou Fechado com Solução de Contorno conforme o resultado.
3. Preencher Assunto com Finalização e descrever ações, testes, resultado e orientação necessária ao usuário.
4. Quando houver contorno, registrar a limitação e o acompanhamento necessário para solução definitiva.
5. Enviar e conferir se o encerramento aparece no histórico e na vinculação com o pai.

## 6 Validação e encerramento

Nota de conclusão suficiente para que o N1 produza o retorno ao usuário.

Contorno não apresentado como solução definitiva.

## 7 Exceções e limites

Se Fechar não estiver disponível, conferir propriedade, perfil e estado e acionar o administrador.

Não criar e encerrar chamados artificiais apenas para liberar uma opção de interface.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0048 — Como encerrar um chamado no N2.docx`
- `F0142 — Como encerrar um chamado no N2.pdf`

**Alterações nesta revisão:** Removida a orientação de criar filho artificial para desbloquear o botão Fechar. Estados confirmados em Status de Fechamento B8:D10.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
