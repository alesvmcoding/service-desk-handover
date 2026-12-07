---
title: "POP002 — Classificação de chamados por serviço e tipo"
description: "Procedimento operacional padrão POP002: Classificação de chamados por serviço e tipo (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Fluig
  - Revisão concluída
---

# POP002 — Classificação de chamados por serviço e tipo

<div class="pop-meta-bar">
  <span class="pop-code">POP002</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Classificar cada atendimento de acordo com o serviço cadastrado e com a edição 5.0 do catálogo.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Relato do solicitante, sistema afetado, departamento e localidade.

Catálogo 5.0 disponível para consulta da visão N1 e da aba Catálogo - Tipo.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 12, 20.

No encerramento, observar a aba Status de Fechamento: estados de Solucionado 1º Nível e Direcionado para a Fila Executora são do N1; Fechado com Sucesso, Fechado sem Sucesso e Fechado com Solução de Contorno não são estados do N1.

## 5 Execução

1. Ler a solicitação e identificar o serviço pelo caminho completo, evitando escolher apenas por palavra semelhante.
2. Consultar a aba Catálogo - Tipo e aplicar a classificação registrada para o caminho do serviço.
3. Abrir Smart Classification e preencher Tipo, Serviço, Acordo de Nível de Serviço, Departamento e Localidade.
4. Conferir na visão N1 se há exigência de Fluig, licença, perfil ou restrição de localidade.
5. Se houver mais de um SLA disponível, selecionar o correspondente à solicitação conforme regra do serviço.
6. Concluir em Classificar Agora e conferir o resultado no histórico.
7. Revisar classificação e resultado antes do encerramento.

## 6 Validação e encerramento

Tipo e caminho do serviço coerentes com o catálogo 5.0.

Departamento e localidade preenchidos com informações verificadas.

## 7 Exceções e limites

Nos caminhos de reset de senha e token consultados no catálogo, aplicar Requisição. A impossibilidade de trabalhar não substitui a classificação institucional por serviço.

Se o serviço não existir na fila, pedir orientação ao dono do catálogo; não escolher um serviço incompatível para concluir o registro.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0012 — CATEGORIZAÇÃO DOS CHAMADOS QUANTO AO TIPO.docx`
- `F0044 — Classificação e divisão de chamados fila N2.docx`
- `F0091 — Fluxo automatizado pendente usuário.docx`
- `F0152 — Procedimento_Introducao_Analistas_OTRS.docx`

**Alterações nesta revisão:** Removida a regra genérica que classificava como incidente toda solicitação que impedisse o trabalho. Mantida a classificação por serviço definida pelo catálogo.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
