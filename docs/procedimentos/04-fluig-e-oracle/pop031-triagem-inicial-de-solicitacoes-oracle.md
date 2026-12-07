---
title: "POP031 — Triagem inicial de solicitações Oracle"
description: "Procedimento operacional padrão POP031: Triagem inicial de solicitações Oracle (Fluig e Oracle)."
tags:
  - Fluig e Oracle
  - Oracle
  - Fluig
  - Revisão concluída
---

# POP031 — Triagem inicial de solicitações Oracle

<div class="pop-meta-bar">
  <span class="pop-code">POP031</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Fluig e Oracle</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Coletar informações úteis ao diagnóstico Oracle e encaminhar o escopo ao N1 Oracle conforme o catálogo atual.

## 2 Aplicação e responsabilidades

Service Desk na triagem, N1 Oracle e responsáveis pelo workflow ou pela execução especializada.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Sistema ou módulo Oracle e relato do usuário identificados.

Número de documento ou processo relacionado e evidência do erro disponíveis quando aplicável.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 78: Oracle (ERP) — Criação de usuário.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Sim.

> **Orientação do catálogo:** Se o chamado incluir solicitação de acesso ao Oracle junto a outro sistema, a parte referente ao Oracle pode ser encaminhada a Fila: SD - N1 - Oracle. Entretanto, o chamado completo não deve ser movido caso existam outras demandas envolvidas, que devem ser tratadas pela equipe responsável ou encaminhadas à fila adequada.

- **Catálogo 5.0, Visão Usuário N1, linha 79: Oracle (ERP) — Bloqueio dos acessos.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Sim.

> **Orientação do catálogo:** Mover para a Fila: SD - N1 - Oracle

- **Catálogo 5.0, Visão Usuário N1, linha 80: Oracle (ERP) — Desbloqueio dos acessos.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Sim.

> **Orientação do catálogo:** Mover para a Fila: SD - N1 - Oracle

Consultar também as linhas 81, 82, 83, 130, 181 da mesma aba para as variações do serviço.

## 5 Execução

1. Identificar o módulo, o processo afetado e a atividade que o usuário tenta executar.
2. Para NFF no FDC, coletar número de NFF, PO e captura do erro.
3. Para cadastro de endereço ou CNPJ de unidade, coletar o dado solicitado, código e nome do local no SG.
4. Para erro de integração, coletar a mensagem completa e a entidade afetada; não encerrar automaticamente apenas por conter SUPPLIER.
5. Para hierarquia ou aprovação de PO, identificar gestor anterior, novo gestor, solicitante e subordinados ou aprovadores envolvidos.
6. Para nova carga XML, coletar NFF, PO e motivo da nova carga.
7. Encaminhar o escopo conforme a visão N1 do catálogo 5.0, usando SD - N1 - Oracle nos serviços que assim determinam.
8. Preservar histórico e acompanhar a continuidade de eventuais demandas de outros sistemas no mesmo chamado.

## 6 Validação e encerramento

Dados do processo e evidência suficientes para triagem especializada.

Não tratada a lista nominal de 2024 como relação atual de usuários-chave.

## 7 Exceções e limites

Direcionamentos antigos a Procurement, Fiscal, Financeiro e fornecedores são contexto histórico. A triagem atual deve respeitar o catálogo e a avaliação N1 Oracle.

Solicitações sem dados devem ser complementadas antes do encaminhamento quando possível.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0003 — Analise N1 - Sistemas Oracle 1 3.docx`

**Alterações nesta revisão:** Mantidas perguntas úteis de triagem e substituídas rotas antigas pela entrada atual do catálogo.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
