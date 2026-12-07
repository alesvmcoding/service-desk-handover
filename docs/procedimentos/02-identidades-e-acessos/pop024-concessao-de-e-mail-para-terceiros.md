---
title: "POP024 — Concessão de e-mail para terceiros"
description: "Procedimento operacional padrão POP024: Concessão de e-mail para terceiros (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Microsoft 365
  - Fluig
  - IAM / SSO
  - Pendência de validação
---

# POP024 — Concessão de e-mail para terceiros

<div class="pop-meta-bar">
  <span class="pop-code">POP024</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Homologar padrão de ID, eventual restituição, grupos e licenciamento de terceiros com os donos de IAM e Microsoft 365.

## 1 Objetivo

Atender concessão de e-mail para terceiro com aprovação e vínculo corretos.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Fluig aprovado pelos responsáveis e chamado associado.

Empresa, vínculo, titular, e-mail de contato e identificador validados.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 20: ADM EXCHANGE - (e-mail) — Liberação de licenças.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Não.

> **Orientação do catálogo:** F1: Lideranças e Colaboradores de Campo (Perfil F1) E1: Administração e Equipe Corporativa (Perfil E1) F3: Unidades Nota: Colaboradores Voluntários / Temporários não são permitidos. Obs: Não alterar licenças de F1 ou F3 para E1. Caso seja necessário, encaminhar chamado ou e-mail da pessoa para analista responsável por aplicações colaborativas analisar.

- **Catálogo 5.0, Visão Usuário N1, linha 22: ADM EXCHANGE - (e-mail) — Criação de e-mail.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Conferir o processo Fluig e a aprovação antes de iniciar a concessão.
2. Pesquisar o terceiro no Gestão de Acessos; se não existir, solicitar ou realizar cadastro apenas com o perfil autorizado.
3. Conferir o registro no Horacius e o padrão de identificador aplicável à empresa.
4. Se houver necessidade de alteração de ID, abrir demanda à fila SGU com o motivo e aguardar retorno.
5. Acessar Acessos e Concessão de Acessos no Horacius e selecionar o ativo E-mail para a pessoa correta.
6. Conferir grupos e licença com o perfil aprovado, observando as regras do catálogo 5.0.
7. Acompanhar a tarefa, validar o resultado e registrar a vinculação Fluig, tarefa e ticket.
8. Concluir a tarefa Fluig no momento correto e informar o solicitante sobre a entrega ao titular.

## 6 Validação e encerramento

Aprovação, vínculo, identificador, ativo e licença conferidos.

Sem segredo no chamado.

## 7 Exceções e limites

A fonte propõe alterar temporariamente o ID e depois restituí-lo. Não executar essa reversão sem regra confirmada e avaliação dos vínculos de acesso.

Erro de concessão não autoriza duplicar conta ou conceder grupos amplos por padrão.

!!! note "Observação de auditoria documental"
    Homologar padrão de ID, eventual restituição, grupos e licenciamento de terceiros com os donos de IAM e Microsoft 365.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0051 — concessão_ativo_e_mail.docx`
- `F0132 — concessão_ativo_e_mail.pdf`

**Alterações nesta revisão:** Retiradas concessões genéricas de grupos e E1 como regra organização. Padronizado controle de aprovação.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
