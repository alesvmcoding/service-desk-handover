---
title: "POP018 — Redefinição de senha de e-mail corporativo"
description: "Procedimento operacional padrão POP018: Redefinição de senha de e-mail corporativo (Microsoft e Compliance)."
tags:
  - Microsoft e Compliance
  - Microsoft 365
  - Fluig
  - IAM / SSO
  - Pendência de validação
---

# POP018 — Redefinição de senha de e-mail corporativo

<div class="pop-meta-bar">
  <span class="pop-code">POP018</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Microsoft e Compliance</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Decidir qual modalidade é vigente para usuário e para unidade. O catálogo 5.0 confirma serviço e tipo, mas não resolve a divergência entre F0068 e F0211.

## 1 Objetivo

Orientar ou realizar a redefinição da senha de e-mail após validar o titular e a modalidade aprovada.

## 2 Aplicação e responsabilidades

Analista autorizado para Microsoft 365 e responsáveis por Compliance ou pela equipe executora, conforme o serviço.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Titular, conta corporativa e contatos de recuperação validados no cadastro institucional.

Para conta de unidade, responsabilidade do solicitante pela unidade ou regional conferida.

Modalidade aplicável confirmada pelo dono do processo.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 18: ADM EXCHANGE - (e-mail) — Reset de senha.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Classificar como Requisição pelo caminho de reset de e-mail do catálogo.
2. Consultar a ficha do titular no Horacius e conferir o destino autorizado para recuperação.
3. Na modalidade de autosserviço descrita em F0068, conferir os métodos de recuperação no Entra ID, corrigindo-os somente após validação do titular.
4. Encaminhar a resposta padrão de redefinição autônoma quando a conta estiver apta a esse fluxo.
5. Na modalidade administrativa descrita em F0211, localizar a conta no Admin Center, gerar senha temporária e exigir alteração no primeiro acesso conforme a política validada.
6. Fazer a entrega apenas ao titular pelo canal autorizado, sem inserir senha no chamado.
7. Confirmar o resultado e responder ao usuário com a modalidade efetivamente aplicada.

## 6 Validação e encerramento

Conta e titular corretos.

Operação ou orientação registrada sem senha.

Estado final do N1 compatível com resultado real.

## 7 Exceções e limites

Não executar troca de método de recuperação com base apenas em dados fornecidos por terceiro.

Não escolher entre autosserviço e redefinição administrativa por suposição de data ou nome de arquivo.

!!! note "Observação de auditoria documental"
    Decidir qual modalidade é vigente para usuário e para unidade. O catálogo 5.0 confirma serviço e tipo, mas não resolve a divergência entre F0068 e F0211.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0068 — Reset de senha e-mail.docx`
- `F0211 — Reset_de_senha_e-mail[1].docx`
- `F0118 — Reset de senha e-mail.pdf`
- `F0224 — Reset de senha e-mail.pdf`

**Alterações nesta revisão:** Tipo corrigido para Requisição. Preservadas as duas modalidades existentes, sem afirmar que uma substituiu a outra.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
