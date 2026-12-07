---
title: "POP001 — Acesso ao OTRS e visualização das filas"
description: "Procedimento operacional padrão POP001: Acesso ao OTRS e visualização das filas (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - OTRS
  - Revisão concluída
---

# POP001 — Acesso ao OTRS e visualização das filas

<div class="pop-meta-bar">
  <span class="pop-code">POP001</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Acessar o OTRS Ligero e localizar os chamados da fila sob responsabilidade do analista.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Conta individual de rede e perfil de atendente habilitado.

Fila atribuída ao analista e acesso à rede corporativa conforme política interna.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 15.

## 5 Execução

1. Acessar https://helpdesk-otrs.organizacao.exemplo/ e autenticar com a própria conta.
2. No menu Chamados, abrir Visão de Filas e selecionar a fila correspondente à atividade.
3. Consultar os chamados apresentados e conferir número, serviço, estado e proprietário antes de abrir um atendimento.
4. Consultar o indicador de cadeado para localizar chamados bloqueados em seu nome e o indicador de monitoramento para acompanhar chamados de outras filas.
5. Se uma fila esperada não estiver disponível, registrar a indisponibilidade e solicitar ajuste ao administrador OTRS; não utilizar a conta de outro analista.

## 6 Validação e encerramento

Confirmar que a fila e os chamados esperados estão acessíveis.

Não alterar estado ou proprietário apenas para testar o acesso.

## 7 Exceções e limites

O acesso a uma fila não autoriza atuação fora do escopo previsto no catálogo.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0076 — Visualizar filas.docx`
- `F0152 — Procedimento_Introducao_Analistas_OTRS.docx`
- `F0154 — Procedimento_Introducao_OTRS_Ligero.docx`
- `F0317 — Visualizar filas.pdf`

**Alterações nesta revisão:** Consolidados os guias de introdução e de visualização de filas, com remoção de repetições.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
