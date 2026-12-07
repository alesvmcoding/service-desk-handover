---
title: "POP021 — Redefinição de senha do SSO e Portal SSO Corporativo"
description: "Procedimento operacional padrão POP021: Redefinição de senha do SSO e Portal SSO Corporativo (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Microsoft 365
  - Fluig
  - IAM / SSO
  - Revisão concluída
---

# POP021 — Redefinição de senha do SSO e Portal SSO Corporativo

<div class="pop-meta-bar">
  <span class="pop-code">POP021</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Redefinir a senha do SSO para o titular validado e comunicar o resultado.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Titular e e-mail cadastrado no Horacius conferidos.

Perfil de administração do ativo SSO.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 47: SSO Corporativo — Reset de senha.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Classificar como Requisição no caminho SSO correspondente do catálogo 5.0.
2. No Horacius, abrir Administração e Pessoas, localizar o titular e conferir os dados do cadastro.
3. Acessar Ativos, Single Sign On SSO e Usuários.
4. Pesquisar a pessoa, conferir seu identificador e selecionar Definir Senha.
5. Utilizar o envio ao próprio usuário no endereço cadastrado e confirmado, conforme o fluxo institucional.
6. Se for necessário atualizar o endereço de recuperação, validar a alteração cadastral antes de salvar e repetir a conferência do destinatário.
7. Comunicar a conclusão no chamado, sem senha no texto ou anexos, e orientar a troca conforme a política.

## 6 Validação e encerramento

Identificador e destino de recuperação conferidos.

Titular recebeu a orientação e resultado foi registrado.

## 7 Exceções e limites

Não alterar e-mail cadastral apenas porque outro endereço foi informado no chamado.

Exibição de senha em tela e envio por Teams dependem do canal aprovado; não reter segredo no atendimento.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0069 — Reset de senha SSO e Portal SSO Corporativo.docx`
- `F0212 — Reset_de_senha_SSO_e_portal_sso_corporativo[1].docx`
- `F0135 — Reset_de_senha_SSO_e_portal_sso_corporativo[1].pdf`
- `F0157 — Reset de senha SSO e Portal SSO Corporativo.pdf`

**Alterações nesta revisão:** Eliminada a contradição Incidente versus Requisição. Caminho do serviço alinhado ao SSO na edição atual.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
