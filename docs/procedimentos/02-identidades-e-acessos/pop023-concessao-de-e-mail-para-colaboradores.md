---
title: "POP023 — Concessão de e-mail para colaboradores"
description: "Procedimento operacional padrão POP023: Concessão de e-mail para colaboradores (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Microsoft 365
  - Fluig
  - IAM / SSO
  - Pendência de validação
---

# POP023 — Concessão de e-mail para colaboradores

<div class="pop-meta-bar">
  <span class="pop-code">POP023</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Confirmar a relação entre concessão automática, exigência de Fluig e grupos por categoria. O catálogo atual não detalha o provisionamento automático.

## 1 Objetivo

Acompanhar a concessão do e-mail corporativo de colaboradores e tratar falhas de integração.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Vínculo de colaborador conferido no cadastro institucional.

Perfis de consulta no Gestão de Acessos e Horacius.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 20: ADM EXCHANGE - (e-mail) — Liberação de licenças.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Não.

> **Orientação do catálogo:** F1: Lideranças e Colaboradores de Campo (Perfil F1) E1: Administração e Equipe Corporativa (Perfil E1) F3: Unidades Nota: Colaboradores Voluntários / Temporários não são permitidos. Obs: Não alterar licenças de F1 ou F3 para E1. Caso seja necessário, encaminhar chamado ou e-mail da pessoa para analista responsável por aplicações colaborativas analisar.

- **Catálogo 5.0, Visão Usuário N1, linha 22: ADM EXCHANGE - (e-mail) — Criação de e-mail.**
  Atendido no N1: Sim. Via Fluig: Sim. Localidade: Qualquer Local. Restrição de licença: Não.
- **Catálogo 5.0, Visão Usuário N1, linha 84: Horacius — Concessão dos acessos.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Não.

## 5 Execução

1. Conferir se o cadastro de colaborador está disponível no Gestão de Acessos e no Horacius.
2. A fonte descreve criação integrada para colaboradores provenientes do Protheus; se a pessoa não aparecer, verificar a integração em vez de cadastrar manualmente uma duplicidade.
3. Consultar o ativo E-mail e as tarefas relacionadas à concessão.
4. Quando houver erro, ler Observações e identificar se o problema está no identificador, atributo ou integração.
5. Para conflito de ID padrão, encaminhar à fila SGU conforme catálogo e aguardar confirmação da correção.
6. Reprocessar o fluxo autorizado e registrar o resultado por tarefa e ativo.
7. Conferir o perfil de licença aplicável na linha 20 do catálogo 5.0; não assumir E1 para todas as categorias.
8. Informar ao solicitante o resultado e o canal de entrega do acesso, sem registrar credenciais.

## 6 Validação e encerramento

Cadastro sem duplicidade, ativo e resultado rastreáveis.

Licença conforme categoria e orientação atual, sem concessão genérica de E1.

## 7 Exceções e limites

A criação de e-mail aparece como Via Fluig na linha 22, enquanto a fonte descreve concessão automática de colaboradores. Confirmar a exceção de integração com o dono do processo.

Concessão manual direta no Microsoft 365 não deve ser adotada como atalho não aprovado.

!!! note "Observação de auditoria documental"
    Confirmar a relação entre concessão automática, exigência de Fluig e grupos por categoria. O catálogo atual não detalha o provisionamento automático.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0051 — concessão_ativo_e_mail.docx`
- `F0031 — concessão_ativo_e_mail 1.pdf`
- `F0132 — concessão_ativo_e_mail.pdf`

**Alterações nesta revisão:** Retirada a afirmação de licença E1 automática para todos. Preservado diagnóstico de integração.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
