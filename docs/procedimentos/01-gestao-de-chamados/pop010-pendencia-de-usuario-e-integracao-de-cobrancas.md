---
title: "POP010 — Pendência de usuário e integração de cobranças"
description: "Procedimento operacional padrão POP010: Pendência de usuário e integração de cobranças (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Pendência de validação
---

# POP010 — Pendência de usuário e integração de cobranças

<div class="pop-meta-bar">
  <span class="pop-code">POP010</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Confirmar a regra de ausência de retorno e o estado final do job. Os documentos divergem e o catálogo 5.0 não define a configuração da automação.

## 1 Objetivo

Solicitar informações ao usuário e acompanhar as tentativas de contato sem presumir solução pela falta de resposta.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Fila habilitada para a integração e regra do job confirmadas pelo administrador.

Informação pendente e responsável pelo acompanhamento definidos.

## 4 Classificação e encaminhamento

Referência no catálogo 5.0: Catálogo - Procedimentos Gerais, linhas 16.

No encerramento, observar a aba Status de Fechamento: estados de Solucionado 1º Nível e Direcionado para a Fila Executora são do N1; Fechado com Sucesso, Fechado sem Sucesso e Fechado com Solução de Contorno não são estados do N1.

## 5 Execução

1. Classificar o chamado e informar com clareza quais dados ou testes são necessários.
2. Nas filas habilitadas, abrir Comunicação e Observações, preencher o assunto e a mensagem e selecionar Pendente Usuário.
3. Quando houver anexos, utilizar a resposta de e-mail apropriada e aplicar Pendente Usuário conforme o fluxo validado.
4. Conferir no histórico se a mensagem foi enviada e se as tentativas automáticas foram registradas.
5. As fontes descrevem três tentativas em três dias úteis; conferir canais, turnos, feriados e fila antes de depender da automação.
6. Quando houver retorno, revisar os dados e retomar o atendimento.
7. Sem retorno, aplicar apenas a regra de encerramento confirmada para a fila e para a finalidade da pendência.

## 6 Validação e encerramento

Tentativas com data, canal e resultado rastreáveis.

Estado final compatível com o N1 ou com a fila executora.

## 7 Exceções e limites

Não equiparar falta de informação, validação de contorno e incidente ainda ativo.

Evitar cobranças manuais duplicadas quando o job já realizou a tentativa.

!!! note "Observação de auditoria documental"
    Confirmar a regra de ausência de retorno e o estado final do job. Os documentos divergem e o catálogo 5.0 não define a configuração da automação.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0050 — Como utilizar a integração com o pendente usuário.docx`
- `F0091 — Fluxo automatizado pendente usuário.docx`
- `F0144 — Como utilizar a integração com o pendente usuário.pdf`
- `F0145 — Fluxo automatizado pendente usuário.pdf`
- `F0060 — Procedimento de Utilização dos Status de Chamado.docx`
- `F0135 — Reset_de_senha_SSO_e_portal_sso_corporativo[1].pdf`

**Alterações nesta revisão:** Removida a conclusão de que ausência de retorno comprova resolução. Estados finais ajustados à separação N1 e executoras.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
