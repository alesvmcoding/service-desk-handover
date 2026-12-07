---
title: "FOR001 — Questionário de Acesso ao EPM"
description: "Modelo padronizado de coleta de informações para solicitação e revisão de acesso ao Oracle EPM."
tags:
  - Modelos
  - Oracle
  - EPM
---

# FOR001 — Questionário para Solicitação de Acesso ao EPM

<div class="pop-meta-bar">
  <span class="pop-code">FOR001</span>
  <span>Versão 1.0</span>
  <span>19/11/2026</span>
  <span>Modelo de Formulário</span>
</div>

Preencha os campos abaixo e vincule a autorização formal do gestor ao chamado antes de encaminhar para a fila `SD - N1 - Oracle` (Catálogo v5.0, linha 181).

## Modelo Copiável para Registro no Chamado

```text
Solicitante
Nome: [preencher]
Cargo ou função: [preencher]
Contato corporativo: [preencher]
Cidade e estado: [preencher]
Departamento: [preencher]
Acesso atual
Perfis ou visões atuais: [preencher]
Acessos que devem permanecer: [preencher]
Acessos que devem ser removidos: [preencher]
Acesso solicitado
Perfis ou visões desejados: [preencher]
Escopo por localidade ou unidade: [preencher]
Colaborador de referência quando aplicável: [preencher]
Decisão sobre acesso do colaborador substituído: [preencher]
Justificativa e autorização
Motivo da alteração: [preencher]
Nome e cargo do autorizador: [preencher]
Contato corporativo do autorizador: [preencher]
Referência ou anexo da autorização: [preencher]
Ticket OTRS relacionado: [preencher]
Fluig relacionado quando existir: [preencher]
```

## Campos Estruturados

| Bloco | Campos Obrigatórios |
| --- | --- |
| **Solicitante** | Nome, Cargo ou função, Contato corporativo, Cidade e estado, Departamento |
| **Acesso atual** | Perfis ou visões atuais, Acessos que devem permanecer, Acessos que devem ser removidos |
| **Acesso solicitado** | Perfis ou visões desejados, Escopo por localidade ou unidade, Colaborador de referência, Decisão sobre acesso substituído |
| **Justificativa e autorização** | Motivo da alteração, Nome e cargo do autorizador, Contato corporativo, Anexo da autorização, Ticket OTRS, Fluig |

!!! info "Procedimento vinculado"
    Consulte o passo a passo completo de triagem e envio em [POP030 — Solicitação de acesso ao EPM](../04-fluig-e-oracle/pop030-solicitacao-de-acesso-ao-epm.md).
