---
title: "POP025 — Tratamento de tarefas de provisionamento no Horacius"
description: "Procedimento operacional padrão POP025: Tratamento de tarefas de provisionamento no Horacius (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Fluig
  - IAM / SSO
  - Revisão concluída
---

# POP025 — Tratamento de tarefas de provisionamento no Horacius

<div class="pop-meta-bar">
  <span class="pop-code">POP025</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Diagnosticar tarefas de concessão com falha e registrar resultado comprovado.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Chamado ou demanda de origem identificado.

Perfil de execução de tarefas Horacius.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 84: Horacius — Concessão dos acessos.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.
- **Catálogo 5.0, Visão Usuário N1, linha 87: Horacius — Esclarecer Dúvida.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

> **Orientação do catálogo:** Caso necessite de suporte, dividir com a Fila: SD - Sistemas - Gestão de Usuários (SGU). Não é necessário bloquear no nome do analista.

- **Catálogo 5.0, Visão Usuário N1, linha 88: Horacius — Relatar um Problema.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

> **Orientação do catálogo:** Caso necessite de suporte, dividir com a Fila: SD - Sistemas - Gestão de Usuários (SGU). Não é necessário bloquear no nome do analista.

## 5 Execução

1. Acessar https://iam.organizacao.exemplo/ e abrir Executar e Tarefas.
2. Pesquisar pela tarefa vinculada à demanda ou pelo filtro autorizado para a fila; não restringir toda a operação apenas às tarefas criadas pelo próprio analista.
3. Abrir a tarefa e ler Observações para identificar o erro.
4. Para falha de atributo de rede, conferir o atributo esperado no cadastro e acionar o responsável quando necessário.
5. Após a correção autorizada, usar Reprocessar e conferir o resultado no ativo.
6. Se houver conflito de ID padrão ou LDAP, encaminhar à fila SD - Sistemas - Gestão de Usuários (SGU) conforme as linhas 87 e 88 e aguardar retorno.
7. Encerrar como executada apenas quando houver evidência da execução. Se for necessário encerrar como não executada para um fluxo específico, registrar o motivo e a tarefa ou ação de continuidade.

## 6 Validação e encerramento

Código da tarefa, erro, ação e resultado no histórico.

Fechamento da tarefa não usado como substituto da validação do acesso.

## 7 Exceções e limites

Não revogar e conceder acesso indiscriminadamente para tentar corrigir qualquer erro.

Erro persistente ou não documentado exige escalonamento ao responsável pelo ativo.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0065 — Procedimento para Tratamento de Tarefas no Horacius.docx`
- `F0133 — Procedimento para Tratamento de Tarefas no Horacius.pdf`

**Alterações nesta revisão:** Separado diagnóstico de provisionamento da revogação. Incluída visão de tarefas da equipe e evidência de resultado.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
