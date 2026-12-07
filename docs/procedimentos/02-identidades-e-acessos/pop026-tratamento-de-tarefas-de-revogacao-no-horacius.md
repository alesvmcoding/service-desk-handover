---
title: "POP026 — Tratamento de tarefas de revogação no Horacius"
description: "Procedimento operacional padrão POP026: Tratamento de tarefas de revogação no Horacius (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - OTRS
  - Fluig
  - IAM / SSO
  - Revisão concluída
---

# POP026 — Tratamento de tarefas de revogação no Horacius

<div class="pop-meta-bar">
  <span class="pop-code">POP026</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Conferir a revogação por ativo e concluir tarefas apenas com resultado comprovado.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Demanda de revogação autorizada, tarefa e titular identificados.

Acesso de consulta aos ativos necessários.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 85: Horacius — Revogação dos acessos.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. No OTRS, abrir o chamado da fila Horacius e identificar o código da tarefa.
2. No Horacius, abrir Executar e Tarefas, pesquisar o código e ler o erro.
3. Para erro de remoção de licença ou grupo de e-mail, conferir a atribuição atual no Admin 365 e executar apenas a revogação aprovada para o cenário.
4. Para Usuário não existe no Ativo de login de rede, conferir a identidade e a situação real da conta no AD antes de concluir a tarefa.
5. Se o usuário ainda possuir acesso indevido ou o erro persistir, reprocessar conforme o fluxo e acionar SGU.
6. Para erro de desabilitação em Office, LDAP ou SGU, registrar o diagnóstico e aguardar o retorno da equipe responsável.
7. Registrar a evidência por ativo e concluir a tarefa e o ticket com o resultado efetivo.

## 6 Validação e encerramento

Revogação demonstrada em cada ativo do escopo.

Erros escalados permanecem com responsável e próximo passo.

## 7 Exceções e limites

Não remover todas as licenças e grupos de qualquer usuário apenas porque existe uma tarefa com erro.

Conta inexistente só justifica conclusão após confirmar que é a identidade correta e que não resta acesso no escopo.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0066 — Procedimento para tratar tarefas de revogação de acesso no Horacius.docx`

**Alterações nesta revisão:** Restringida a remoção ao escopo autorizado. Mantido retorno SGU para erro persistente.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
