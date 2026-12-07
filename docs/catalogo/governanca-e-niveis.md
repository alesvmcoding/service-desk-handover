---
title: "Governança e Estrutura de Níveis"
description: "Modelo operacional sanitizado entre N1, N2 Regional, N3/Sistemas e Coordenação de TI."
---

# Governança e Estrutura de Atendimento (N1, N2 e N3)

!!! note "Visão agregada e anonimizada"
    Nomes individuais de analistas, empresas parceiras e e-mails pessoais foram removidos desta edição. Os números abaixo mostram a estrutura operacional extraída do Catálogo v5.0.

<div class="summary-strip">
  <div class="summary-item"><strong>52</strong><span>Posições mapeadas em TI</span></div>
  <div class="summary-item"><strong>34</strong><span>Células / filas regionais</span></div>
  <div class="summary-item"><strong>27</strong><span>UFs e polos com coordenação</span></div>
  <div class="summary-item"><strong>3</strong><span>Camadas de escalonamento</span></div>
</div>

## Fluxo de Escalonamento entre Camadas

```mermaid
flowchart LR
    U[Solicitante / Unidade] --> N1[N1 — Central de Serviços]
    N1 -->|Resolve no 1o contato| F1[Solucionado 1o Nível]
    N1 -->|Suporte presencial / regional| N2[N2 — Suporte Regional por UF]
    N1 -->|Infraestrutura / Redes / M365| N3[N3 — Infraestrutura e Segurança]
    N1 -->|ERP / CRM / BI / Fluig / IAM| SIS[Sistemas e Data Science]
    N2 -->|Retorno no Filho| N1
    N3 -->|Retorno no Filho| N1
    SIS -->|Retorno no Filho| N1
    COORD[Coordenação Regional / TI] -.->|Priorização e governança| N1
    COORD -.-> N2
```

## Distribuição Agregada por Camada

| Camada Operacional | Posições Mapeadas | Responsabilidade Principal |
| --- | --- | --- |
| **Nível 1 (Service Desk & Oracle N1)** | 7 | Triagem, classificação, resolução no primeiro contato, gestão de chamados Pai/Filho e resposta final ao usuário |
| **Nível 2 (Suporte Regional / Campo)** | 43 | Atendimento presencial (*in loco*), hardware, periféricos e suporte técnico regionalizado por estado |
| **Coordenação, Conhecimento e Apoio** | 2 | Distribuição de fila, governança de base de conhecimento, priorização urgente e interface com N3/Sistemas |

## Células de Atendimento por Equipe / Região

| Equipe / Célula | Capacidade Mapeada | Regra de Encaminhamento |
| --- | --- | --- |
| `Coord - BA` | 1 | Governança / suporte especializado |
| `N1 - MG` | 1 | Atendimento direto na fila N1 correspondente |
| `N1 - PI` | 1 | Atendimento direto na fila N1 correspondente |
| `N1 - SP` | 5 | Atendimento direto na fila N1 correspondente |
| `N2 - AC` | 1 | Dividir chamado filho para `SD - N2 - AC` |
| `N2 - AL` | 1 | Dividir chamado filho para `SD - N2 - AL` |
| `N2 - AM` | 1 | Dividir chamado filho para `SD - N2 - AM` |
| `N2 - AP` | 1 | Dividir chamado filho para `SD - N2 - AP` |
| `N2 - BA` | 2 | Dividir chamado filho para `SD - N2 - BA` |
| `N2 - CE` | 1 | Dividir chamado filho para `SD - N2 - CE` |
| `N2 - Campos de G. / RJ` | 1 | Dividir chamado filho para `SD - N2 - Campos de G. / RJ` |
| `N2 - DF` | 1 | Dividir chamado filho para `SD - N2 - DF` |
| `N2 - ES` | 1 | Dividir chamado filho para `SD - N2 - ES` |
| `N2 - GO` | 1 | Dividir chamado filho para `SD - N2 - GO` |
| `N2 - MA` | 1 | Dividir chamado filho para `SD - N2 - MA` |
| `N2 - MG` | 2 | Dividir chamado filho para `SD - N2 - MG` |
| `N2 - MS` | 1 | Dividir chamado filho para `SD - N2 - MS` |
| `N2 - MT` | 1 | Dividir chamado filho para `SD - N2 - MT` |
| `N2 - PA` | 2 | Dividir chamado filho para `SD - N2 - PA` |
| `N2 - PB` | 1 | Dividir chamado filho para `SD - N2 - PB` |
| `N2 - PE` | 1 | Dividir chamado filho para `SD - N2 - PE` |
| `N2 - PI` | 1 | Dividir chamado filho para `SD - N2 - PI` |
| `N2 - PR` | 2 | Dividir chamado filho para `SD - N2 - PR` |
| `N2 - RJ` | 5 | Dividir chamado filho para `SD - N2 - RJ` |
| `N2 - RN` | 1 | Dividir chamado filho para `SD - N2 - RN` |
| `N2 - RO` | 1 | Dividir chamado filho para `SD - N2 - RO` |
| `N2 - RR` | 1 | Dividir chamado filho para `SD - N2 - RR` |
| `N2 - RS` | 2 | Dividir chamado filho para `SD - N2 - RS` |
| `N2 - SC` | 2 | Dividir chamado filho para `SD - N2 - SC` |
| `N2 - SE` | 1 | Dividir chamado filho para `SD - N2 - SE` |
| `N2 - SP` | 5 | Dividir chamado filho para `SD - N2 - SP` |
| `N2 - TO` | 1 | Dividir chamado filho para `SD - N2 - TO` |
| `N2 - Unidade Sede` | 1 | Dividir chamado filho para `SD - N2 - Unidade Sede` |
| `Suporte Conhecimento - SP` | 1 | Governança / suporte especializado |

## Cobertura de Coordenação Regional

A matriz de governança cobre **27 localidades/UFs** em território nacional, garantindo ponto focal para solicitações urgentes e alinhamento operacional:

`AC`, `AL`, `AM`, `AP`, `BA`, `CE`, `DF`, `ES`, `GO`, `MA`, `MG`, `MS`, `MT`, `PA`, `PB`, `PE`, `PI`, `PR`, `RJ`, `RJ - Campos`, `RN`, `RO`, `RR`, `RS`, `SE`, `TO`, `Unidade Sede - SP`.
