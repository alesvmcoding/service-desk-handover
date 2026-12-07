---
title: "POP006 — Encaminhamento para o suporte de nível 2"
description: "Procedimento operacional padrão POP006: Encaminhamento para o suporte de nível 2 (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Revisão concluída
---

# POP006 — Encaminhamento para o suporte de nível 2

<div class="pop-meta-bar">
  <span class="pop-code">POP006</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Direcionar o atendimento N2 ao responsável da localidade correta.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Dados de departamento, estado e localidade confirmados.

Abas Catálogo - Analistas e Catálogo - Coordenadores TI da edição 5.0 disponíveis.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 18.

## 5 Execução

1. Concluir a triagem e conferir no catálogo se a demanda pertence ao N2 ou a outra fila especializada.
2. Consultar o analista e o responsável de distribuição da localidade nas abas atuais de contatos.
3. Dividir via Fone, selecionando a fila N2 correspondente e o proprietário conforme regra atual de distribuição.
4. Se o proprietário não aparecer, utilizar a atualização da lista de atendentes e conferir o perfil disponível.
5. Criar o filho, ativar Monitorar e atualizar o pai para o acompanhamento aplicável.
6. Ao receber o retorno do N2, conferir o resultado e encaminhar a resposta ao solicitante pelo chamado pai.

## 6 Validação e encerramento

Estado, fila e responsável coerentes.

Resultado do filho refletido no encerramento do pai.

## 7 Exceções e limites

Não reutilizar automaticamente a antiga indicação nominal para São Paulo ou uma cor de célula sem conferir os contatos atuais.

Responsável indisponível deve ser tratado com a coordenação da localidade.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0044 — Classificação e divisão de chamados fila N2.docx`
- `F0138 — Classificação e divisão de chamados fila N2.pdf`
- `F0046 — Como dividir um chamado.docx`

**Alterações nesta revisão:** Substituída a referência nominal fixa pela consulta às abas atuais do catálogo.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
