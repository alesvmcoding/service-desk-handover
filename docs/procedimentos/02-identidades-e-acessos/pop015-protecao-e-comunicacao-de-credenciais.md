---
title: "POP015 — Proteção e comunicação de credenciais"
description: "Procedimento operacional padrão POP015: Proteção e comunicação de credenciais (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Microsoft 365
  - IAM / SSO
  - Revisão concluída
---

# POP015 — Proteção e comunicação de credenciais

<div class="pop-meta-bar">
  <span class="pop-code">POP015</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Evitar exposição de senhas e garantir que a orientação de acesso chegue ao titular correto.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Titular validado conforme o procedimento do sistema.

Canal institucional de entrega aprovado pela Segurança da Informação.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 10.

## 5 Execução

1. Verificar se o sistema permite que o próprio usuário redefina a senha ou receba diretamente um link de redefinição.
2. Não registrar senha ou token em artigo, nota, anexo ou resposta do chamado.
3. Quando a operação exigir senha temporária, seguir o canal aprovado e enviá-la exclusivamente ao titular validado, sem terceiros em cópia.
4. Exigir ou orientar a alteração no primeiro acesso conforme recurso disponível.
5. Registrar no chamado apenas a confirmação da operação e do canal utilizado, sem o segredo.
6. Se houver exposição, comunicar o responsável por Segurança e seguir o processo de substituição de credencial.

## 6 Validação e encerramento

Sem segredo retido no chamado.

Destinatário e canal conferidos antes do envio.

## 7 Exceções e limites

As fontes descrevem Teams e e-mail. A escolha do canal e sua retenção precisam seguir a política vigente.

Não afirmar que apagar a mensagem elimina cópias, registros ou retenções da plataforma.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0009 — Boas praticas - Senhas.docx`
- `F0010 — Boas praticas - Senhas.pdf`
- `F0210 — Reset_de_senha_CRM[1].docx`
- `F0211 — Reset_de_senha_e-mail[1].docx`
- `F0135 — Reset_de_senha_SSO_e_portal_sso_corporativo[1].pdf`

**Alterações nesta revisão:** Removida a conclusão jurídica genérica e separada a orientação operacional da definição do canal de segurança.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
