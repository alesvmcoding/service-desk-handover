---
title: "Workshop OTRS / Ligero: Procedimentos Operacionais (N1 & N2)"
description: "Workshop em 5 módulos com boas práticas de atendimento, fluxo Pai/Filho, regras de Oracle/CRM/Fluig, flashcards e quiz."
tags:
  - Workshop
  - OTRS
  - Oracle
  - Fluig
---

# Workshop OTRS / Ligero: Service Desk N1 & N2

<div class="pop-meta-bar">
  <span class="pop-code">WORKSHOP</span>
  <span>Central de Serviços</span>
  <span>5 módulos</span>
  <span>Flashcards e Quiz</span>
</div>

Material de alinhamento para analistas de **N1 e N2** cobrindo criação e classificação de chamados, fluxo Pai/Filho, exceções de Oracle/CRM/Fluig, conduta de fila e fixação prática.

---

## Módulo 1: Acesso e Criação de Chamados

### Como acessar

1. Abra `https://helpdesk-otrs.organizacao.exemplo/`.
2. Entre com seu login e senha de rede.
3. Clique em **Login**.

### Regras de criação de chamado

=== "Campos Obrigatórios"

    - **Tipo:** `Incidente` ou `Requisição`
    - **Usuário Cliente:** e-mail do solicitante
    - **Para a Fila:** fila responsável
    - **Serviço:** compatível com o Catálogo v5.0 (define o SLA automaticamente)
    - **Proprietário:** analista responsável
    - **Assunto:** título claro e objetivo
    - **Texto:** relato detalhado do usuário
    - **Estado:** `Aberto`
    - **Departamento e Localidade:** sempre do solicitante

=== "Boas Práticas"

    - Crie chamados diretos pelo menu superior **Novo Chamado via Fone**.
    - Se a lista de analistas não carregar no campo Proprietário, clique no ícone **Refresh**.
    - Escreva o relato com clareza para evitar idas e vindas.

=== "Erros Comuns"

    - Deixar o campo **Texto** em branco.
    - Preencher **Departamento** e **Localidade** com os dados do analista em vez do solicitante.
    - Deixar o **Proprietário** errado.
    - Abrir chamados via automação usando o próprio e-mail da Central de Serviços.

---

## Módulo 2: Classificação e Estados do Chamado

### Referência rápida de estados

| Estado | Quando usar | Responsável |
| --- | --- | --- |
| `NOVO` | Chamado aberto por e-mail sem interação inicial | Service Desk (N1) |
| `ABERTO` | Chamado criado no Ligero ou direcionado pela coordenação | Service Desk (N1) |
| `EM ATENDIMENTO` | Analista iniciou efetivamente a tratativa | Analista |
| `PENDENTE FOLLOW-UP` | Chamado pai encaminhado via filho para outra fila | Service Desk (N1) |
| `PENDENTE USUÁRIO` | Aguardando retorno do solicitante (até 3 tentativas) | Analista |
| `PENDENTE FORNECEDOR` | Aguardando parceiro ou fornecedor externo | Analista |
| `FECHADO COM SUCESSO` | Chamado filho concluído pela fila executora | N2 / Executoras |

### Como classificar em 7 passos

1. Abra o chamado na sua lista de chamados bloqueados.
2. Clique em **Smart Classification** no menu do chamado.
3. Preencha **Título** e **Tipo** (`Incidente` ou `Requisição`).
4. Escolha o **Serviço** compatível (o SLA preenche sozinho).
5. Defina o **Próximo Estado** (`Aberto`, `Em Atendimento`, `Pendente Usuário`, etc.).
6. Confira **Departamento e Localidade** pelos dados do solicitante.
7. Clique em **Classificar Agora!** para salvar.

---

## Módulo 3: Chamados PAI / FILHO e Follow-Up

Sempre que outra fila (N2 regional, N3 ou Sistemas) precisar executar a solicitação, divida o chamado original (**PAI**) para gerar um ticket vinculado (**FILHO**).

```mermaid
flowchart LR
    subgraph PAI["Chamado PAI (Service Desk N1)"]
      P1["1. Abrir chamado pai"] --> P2["2. Selecionar 1o artigo"]
      P2 --> P3["3. Dividir -> Chamado via Fone"]
      P3 --> P4["4. Preencher fila executora e criar"]
      P4 --> P5["5. Alterar PAI para Pendente Follow-Up"]
    end
    subgraph FILHO["Chamado FILHO (Fila Executora)"]
      F1["1. Abrir chamado filho criado"] --> F2["2. Clicar em Monitorar"]
      F2 --> F3["3. Receber notificações"]
      F3 --> F4["4. Conferir resposta da fila"]
      F4 --> F5["5. Fechar PAI com nota"]
    end
    P4 --> F1
```

!!! warning "Duas regras obrigatórias no fluxo Pai / Filho"
    1. Mude o chamado PAI para `Pendente Follow-Up` logo após criar o filho.
    2. Clique em **Monitorar** dentro de todo chamado filho que você abrir.

---

## Módulo 4: Regras Específicas, Conduta e Boas Práticas

### Regras de N2 Regional e Oracle

=== "Chamados N2 Regional"

    - **Da sua própria UF:** atender na fila N2 do estado.
    - **Unidade Sede (SP):** mover para a liderança técnica regional ajustar e distribuir ao time.
    - **Demais estados:** dividir chamado filho para `SD - N2 - Suporte - [UF]`.
    - **N2 na fila N1:** se um chamado N2 do seu estado estiver na fila N1 e você puder resolver, encerre direto no N1 sem criar filho.

=== "Chamados Oracle (exceto CRM)"

    - Pedidos **exclusivamente Oracle** (exceto CRM) devem ser **movidos** para `SD - N1 - Oracle`.
    - Deixe **EM ABERTO** e **DESBLOQUEADO** (mover já desbloqueia automaticamente).
    - **Nunca dividir** quando for somente Oracle.
    - **Exceção:** se o chamado misturar mais de uma solicitação (ex.: Fluig + e-mail + Oracle), pode dividir um filho para Oracle.

=== "Oracle CRM"

    - O CRM pertence à Oracle, mas **não vai para a fila N1 Oracle**.
    - O atendimento começa **direto no N1**.
    - Só se o N1 não conseguir resolver, divida um filho para `SD - Sistemas - Oracle CRM`, mude o Pai para `Pendente Follow-Up` e monitore o retorno.

### Fluig e encerramento correto

| Frente | O que fazer | O que evitar |
| --- | --- | --- |
| **Fluig** | Contatar pelo Teams, usar `Pendente Operação`, ajustar o cliente antes de iniciar e fechar apenas o próprio atendimento | Usar `Pendente Usuário` no Fluig (a automação não cadastra o e-mail do solicitante) ou fechar Fluig de outro colega |
| **Encerramento N1 / N2** | Registrar o que foi feito, anexar prints/laudos e conferir o retorno do filho antes de responder | Fechar com frase genérica como *"Encerrado com sucesso"* |

### Conduta na fila

- **Não puxe chamados direto da fila:** avise no canal que está livre e aguarde o direcionamento da coordenação.
- **Não puxe chamado bloqueado por outro analista:** avise ao usuário que o caso está em atendimento e será respondido em breve.
- **Não faça cobranças diretas entre analistas:** reporte dificuldades operacionais à Coordenação da Central de Serviços.
- **Pedidos urgentes:** oriente o solicitante ou gestor local a pedir priorização para a Coordenação de TI.

---

## Módulo 5: Fixação de Conteúdo e Quiz

Clique nos cartões abaixo para revisar as regras rápidas e faça o quiz situacional em seguida.

<div id="workshop-flashcards" class="workshop-widget"></div>

<div id="workshop-quiz" class="workshop-widget"></div>
