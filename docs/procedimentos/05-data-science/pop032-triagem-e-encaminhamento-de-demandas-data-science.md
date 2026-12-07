---
title: "POP032 — Triagem e encaminhamento de demandas Data Science"
description: "Procedimento operacional padrão POP032: Triagem e encaminhamento de demandas Data Science (Data Science e BI)."
tags:
  - Data Science e BI
  - Fluig
  - Power BI / Dados
  - Revisão concluída
---

# POP032 — Triagem e encaminhamento de demandas Data Science

<div class="pop-meta-bar">
  <span class="pop-code">POP032</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Data Science e BI</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Coletar o conjunto mínimo de dados antes de dividir a demanda para Data Science.

## 2 Aplicação e responsabilidades

Service Desk para levantamento e acompanhamento; Data Science para análise e execução especializada.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Tipo de pedido identificado: erro, acesso, extração, relatório, atualização ou melhoria.

Relato, origem dos dados, escopo e solicitante disponíveis.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 187: BI/Analytics — Melhorias.**
  Atendido no N1: Não. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Sim.

> **Orientação do catálogo:** Observar o procedimento e se necessário dividir o chamado com a fila: SD - Sistemas - Data Science (VIDE PROCED.). Não é necessário bloquear no nome do analista.

- **Catálogo 5.0, Visão Usuário N1, linha 188: BI/Analytics — Solicitação de atualização de visão.**
  Atendido no N1: Não. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Sim.

> **Orientação do catálogo:** Observar o procedimento e se necessário dividir o chamado com a fila: SD - Sistemas - Data Science (VIDE PROCED.). Não é necessário bloquear no nome do analista.

- **Catálogo 5.0, Visão Usuário N1, linha 189: BI/Analytics — Solicitação de acesso Power BI.**
  Atendido no N1: Não. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Sim.

> **Orientação do catálogo:** Observar o procedimento e se necessário dividir o chamado com a fila: SD - Sistemas - Data Science (VIDE PROCED.). Não é necessário bloquear no nome do analista.

Consultar também as linhas 190, 191, 192, 193, 194 da mesma aba para as variações do serviço.

## 5 Execução

1. Classificar pelo serviço exato e conferir a orientação correspondente na visão N1.
2. Quando faltarem dados, solicitar ao usuário as informações usando o modelo N1 – Dados Data Science, conferindo seu conteúdo antes do envio.
3. Para erro, coletar visão ou relatório, descrição, evidência e horário.
4. Para novo relatório ou extração, coletar finalidade, campos, origem, público e período.
5. Após receber os dados, dividir via Fone para a fila Data Science indicada no catálogo.
6. As linhas do catálogo usam o rótulo SD - Sistemas - Data Science; selecionar o nome equivalente cadastrado e confirmar com o administrador em caso de divergência.
7. Não bloquear em nome de analista quando o catálogo dispensa. Monitorar o filho e manter o usuário informado.
8. Conferir o resultado e finalizar o pai pelo fluxo do N1.

## 6 Validação e encerramento

Solicitação completa, finalidade definida e contexto transferido.

Resposta final ao usuário e estado coerentes.

## 7 Exceções e limites

Não copiar para a operação os exemplos didáticos de estados não existentes contidos nos workshops.

Não encaminhar base de dados desnecessária ou ampliar público sem autorização.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0057 — Procedimento de Coleta de Dados para Encaminhamento à Fila de Data Science.docx`
- `F0147 — Procedimento de Coleta de Dados para Encaminhamento à Fila de Data Science.pdf`

**Alterações nesta revisão:** Retirados exemplos genéricos incompatíveis e reconciliadas fila e dispensa de proprietário individual.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
