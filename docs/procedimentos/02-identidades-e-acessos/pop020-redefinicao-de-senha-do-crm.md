---
title: "POP020 — Redefinição de senha do CRM"
description: "Procedimento operacional padrão POP020: Redefinição de senha do CRM (Identidades e Acessos)."
tags:
  - Identidades e Acessos
  - Oracle
  - Fluig
  - IAM / SSO
  - Revisão concluída
---

# POP020 — Redefinição de senha do CRM

<div class="pop-meta-bar">
  <span class="pop-code">POP020</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Identidades e Acessos</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Redefinir a senha do CRM conforme o tipo de cadastro de usuário ou unidade.

## 2 Aplicação e responsabilidades

Analista com perfil de acesso autorizado; responsáveis por IAM, SGU ou pelo sistema quando houver escalonamento.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Nome, contato corporativo, localidade e identidade do titular validados.

Acesso administrativo ao CRM e tipo de cadastro identificado.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 40: CRM (Unificado) — Reset de senha operador.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Sim.
- **Catálogo 5.0, Visão Usuário N1, linha 41: CRM (Unificado) — Reset de senha solicitante.**
  Atendido no N1: Sim. Via Fluig: Não. Localidade: Qualquer Local. Restrição de licença: Sim.

## 5 Execução

1. Classificar como Requisição no caminho de reset de senha CRM do catálogo.
2. Para unidade ou contato, acessar Analítico, Gerenciador de Relatórios, Comum, Visualizações Comum, Relatórios de Pesquisa Comum e Pesquisa de Contato.
3. Pesquisar pelo e-mail da unidade, conferir o cadastro e selecionar Redefinir Senha para envio do link ao endereço cadastrado.
4. Para conta de equipe, acessar Configurar Botões, Configuração, Gerenciamento de Equipe e Contas de Equipe por Perfil.
5. Selecionar o segmento aplicável, localizar o usuário e conferir sua identidade.
6. Selecionar Alterar Senha, definir a senha temporária conforme a política e salvar em Salvar e Fechar.
7. Comunicar a operação ao titular pelo canal autorizado e responder ao chamado sobre reset de senha, sem mencionar reset de autenticador.

## 6 Validação e encerramento

Tipo de cadastro e usuário corretos.

Link ou credencial temporária destinado ao titular.

Alteração salva e resultado registrado.

## 7 Exceções e limites

Se o endereço cadastrado estiver incorreto ou a identidade não puder ser validada, não encaminhar recuperação a novo destino sem o processo de validação.

Menus são os descritos pelas fontes; divergência de interface exige confirmação do administrador CRM.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0067 — Reset de senha CRM.docx`
- `F0210 — Reset_de_senha_CRM[1].docx`
- `F0127 — Reset de senha CRM.pdf`

**Alterações nesta revisão:** Classificação reconciliada com o catálogo. Corrigidos os encerramentos copiados de procedimento de MFA.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
