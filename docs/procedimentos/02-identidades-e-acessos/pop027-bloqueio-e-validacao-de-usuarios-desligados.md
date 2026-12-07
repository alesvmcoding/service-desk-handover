---
title: "POP027 — Bloqueio e validação de usuários desligados"
description: "Procedimento operacional padrão POP027: Bloqueio e validação de usuários desligados (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Fluig
  - IAM / SSO
  - Revisão concluída
---

# POP027 — Bloqueio e validação de usuários desligados

<div class="pop-meta-bar">
  <span class="pop-code">POP027</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Validar o desligamento e acompanhar a remoção dos acessos sem bloquear recontratados indevidamente.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Processo Fluig de demissão e autorização do fluxo.

Dados de admissão, demissão e identidade conferidos.

## 4 Classificação e encaminhamento

Aplicar o serviço do sistema correspondente na aba Catálogo - Tipo. Este procedimento de apoio não cria novo serviço, fila ou obrigação de Fluig.

## 5 Execução

1. Localizar o colaborador no Gestão de Acessos e conferir se é a pessoa correta.
2. Validar que o processo de demissão existe e está na etapa devida para a ação.
3. Comparar admissão e demissão. Se a admissão for posterior à demissão registrada, suspender o bloqueio até confirmar possível recontratação.
4. Executar somente as ações de bloqueio previstas para seu perfil e para os sistemas do escopo.
5. Conferir os ativos vinculados e relacionar tarefas de revogação ainda não concluídas.
6. Registrar o resultado por sistema e acionar o responsável por qualquer acesso remanescente.
7. Concluir somente quando os itens do escopo tiverem resultado ou encaminhamento rastreável, com exceções registradas.

## 6 Validação e encerramento

Fluig, pessoa e datas conferidos.

Evidências por sistema e pendências com responsável.

## 7 Exceções e limites

Bloquear rede ou e-mail não comprova bloqueio dos demais sistemas.

Substituir contato nominal único pela coordenação vigente e pelo responsável de Gestão de Acessos.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0056 — Procedimento de Bloqueio e Validação de Usuários Demitidos.docx`
- `F0131 — Procedimento de Bloqueio e Validação de Usuários Demitidos.pdf`

**Alterações nesta revisão:** Incluídas conferência por ativo e exceção explícita para recontratação.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
