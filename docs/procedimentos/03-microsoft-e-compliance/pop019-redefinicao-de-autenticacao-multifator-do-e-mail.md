---
title: "POP019 — Redefinição de autenticação multifator do e-mail"
description: "Procedimento operacional padrão POP019: Redefinição de autenticação multifator do e-mail (Microsoft e Compliance)."
tags:
  - Microsoft e Compliance
  - Microsoft 365
  - Fluig
  - Revisão concluída
---

# POP019 — Redefinição de autenticação multifator do e-mail

<div class="pop-meta-bar">
  <span class="pop-code">POP019</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Microsoft e Compliance</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Permitir o recadastro de MFA após validar o titular e o motivo da redefinição.

## 2 Aplicação e responsabilidades

Analista autorizado para Microsoft 365 e responsáveis por Compliance ou pela equipe executora, conforme o serviço.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Identidade do titular confirmada e conta exata identificada.

Perfil de administração de métodos de autenticação e solicitação autorizada.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 19: ADM EXCHANGE - (e-mail) — Reset do token.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Classificar como Requisição no serviço Reset do Token de e-mail.
2. Acessar Entra ID, Identidade, Usuários e Todos os usuários.
3. Pesquisar o endereço corporativo e abrir Métodos de autenticação.
4. Identificar os métodos relacionados à solicitação e confirmar o escopo da redefinição antes de remover o método antigo.
5. Aplicar a opção de revogação de sessões prevista no fluxo e exigir recadastramento da autenticação multifator conforme as permissões disponíveis.
6. Orientar o titular a cadastrar o novo método e validar o acesso.
7. Registrar ações e resultado, sem token, QR code ou código de recuperação no chamado.

## 6 Validação e encerramento

Usuário orientado e recadastro acompanhado.

Não declarado encerramento de todas as sessões como efeito garantido de um único botão.

## 7 Exceções e limites

Não excluir indiscriminadamente métodos alheios ao pedido.

Se a interface ou o recurso diferir da fonte, solicitar ao administrador o fluxo vigente antes da alteração.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0070 — Reset do autenticador e-mail.docx`
- `F0213 — Reset_do_autenticador_e-mail[1].docx`
- `F0119 — Reset do autenticador e-mail.pdf`

**Alterações nesta revisão:** Tipo atualizado para Requisição. Corrigida a afirmação absoluta sobre desconexão imediata de todos os dispositivos.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
