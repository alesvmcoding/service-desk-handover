---
title: "POP022 — Redefinição de autenticador do SSO"
description: "Procedimento operacional padrão POP022: Redefinição de autenticador do SSO (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Fluig
  - IAM / SSO
  - Pendência de validação
---

# POP022 — Redefinição de autenticador do SSO

<div class="pop-meta-bar">
  <span class="pop-code">POP022</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Confirmar com o administrador SSO o menu vigente e a abrangência de redefinição TOTP antes da primeira execução pela equipe sucessora.

## 1 Objetivo

Remover o vínculo anterior do autenticador para permitir o recadastro do titular.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Titular validado e identificador SSO conferido.

Acesso administrativo ao E-Trust e menu vigente confirmado.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 51: SSO Corporativo — Reset do token.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Classificar como Requisição no serviço de reset de token SSO do catálogo.
2. No Horacius, localizar o titular em Administração e Pessoas e conferir sua identidade.
3. Abrir Ativos, SSO e Usuários; localizar o cadastro e consultar o identificador apresentado em Definir Senha, sem redefinir senha desnecessariamente.
4. No E-Trust, localizar a função de redefinição de token aplicável ao ambiente.
5. Pesquisar o identificador exato e conferir o usuário antes de confirmar a redefinição.
6. Orientar o titular a recadastrar o autenticador no novo dispositivo e validar o acesso.
7. Responder ao usuário e aplicar o estado final do N1 conforme o resultado.

## 6 Validação e encerramento

Identificador do titular coincide nos sistemas.

Novo dispositivo recadastrado ou orientação entregue com acompanhamento registrado.

## 7 Exceções e limites

As fontes contêm Redefinir Token TOTP e o caminho MFA, Google Authenticator, Redefinir QR Code. Não presumir equivalência entre menus sem conferir o ambiente.

Matasenha é operação distinta e não deve ser executada apenas por constar em uma versão antiga.

!!! note "Observação de auditoria documental"
    Confirmar com o administrador SSO o menu vigente e a abrangência de redefinição TOTP antes da primeira execução pela equipe sucessora.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0071 — Reset do autenticador SSO 2.docx`
- `F0072 — Reset do autenticador SSO.docx`
- `F0214 — Reset_do_autenticador_SSO[1].docx`
- `F0134 — Reset do autenticador SSO.pdf`
- `F0158 — Reset do autenticador SSO.pdf`

**Alterações nesta revisão:** Corrigidos índice quebrado, título copiado de e-mail e classificação. Variantes de menu explicitadas.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
