---
title: "POP029 — Criação de usuário no DCSH"
description: "Procedimento operacional padrão POP029: Criação de usuário no DCSH (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Fluig
  - IAM / SSO
  - Revisão concluída
---

# POP029 — Criação de usuário no DCSH

<div class="pop-meta-bar">
  <span class="pop-code">POP029</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Cadastrar usuário no DCSH com o perfil correspondente à necessidade autorizada.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Nome, vínculo, função, localidade, e-mail corporativo e justificativa validados.

Aprovação do perfil e acesso administrativo DCSH.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 99: DCSH — Criação de usuário.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Consultar o serviço de criação de usuário DCSH e classificar como Requisição conforme o caminho atual.
2. Validar a pessoa no Horacius e confirmar seu e-mail corporativo.
3. Acessar DCSH com Office 365 e abrir o módulo Usuários ou TI disponível para seu perfil.
4. Selecionar Cadastrar Usuário e preencher os dados conferidos.
5. Escolher o nível de acesso aprovado: Administrador Brasil, N1, Usuário Comum do estado, Visualizador SOC ou Monitoramento Brasil, conforme finalidade e autorização.
6. Marcar os módulos necessários; Gerenciar Usuários somente para quem tiver essa responsabilidade autorizada.
7. Selecionar conexão Office 365, salvar e conferir o cadastro.
8. Informar o link de acesso e o uso da conta corporativa ao usuário, sem mensagem indevida de reset de senha.

## 6 Validação e encerramento

E-mail, estado, módulos e perfil corretos.

Acesso compatível com a justificativa e sem privilégios excedentes.

## 7 Exceções e limites

Não conceder Administrador Brasil por padrão.

Se o perfil solicitado exceder sua competência de concessão, encaminhar ao responsável do sistema.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0052 — Criação de usuario DCSH.docx`
- `F0209 — Criação_de_usuario_DCSH[1].docx`
- `F0032 — Criação de usuario DCSH.pdf`
- `F0128 — Criação de usuario DCSH.pdf`

**Alterações nesta revisão:** Corrigido encerramento copiado de reset. Priorizada a versão com comunicação de criação de usuário.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
