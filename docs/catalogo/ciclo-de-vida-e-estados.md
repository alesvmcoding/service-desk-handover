---
title: "Ciclo de Vida e Estados de Fechamento"
description: "Estados operacionais no OTRS/Ligero e regras de encerramento exclusivas do N1 e das filas executoras."
---

# Ciclo de Vida e Estados de Fechamento

Cada mudança de estado no OTRS/Ligero dispara notificações ao solicitante, altera a contagem de SLA e registra quem está com a posse do chamado.

## Fluxo de Estados do Chamado

```mermaid
stateDiagram-v2
    [*] --> Novo: Abertura por e-mail / automação
    [*] --> Aberto: Criação via Fone ou triagem inicial
    Novo --> Aberto: Classificação inicial pelo N1
    Aberto --> EmAtendimento: Analista inicia tratativa efetiva
    EmAtendimento --> PendenteUsuario: Aguardando retorno (até 3 tentativas)
    PendenteUsuario --> EmAtendimento: Usuário respondeu
    EmAtendimento --> PendenteFornecedor: Aguardando parceiro externo
    EmAtendimento --> PendenteFollowUp: Divisão para Chamado Filho (N2/N3/Sistemas)
    PendenteFollowUp --> EmAtendimento: Retorno da fila executora
    EmAtendimento --> SolucionadoN1: Resolvido direto no N1
    EmAtendimento --> DirecionadoExecutora: Concluído via Chamado Filho
    SolucionadoN1 --> [*]
    DirecionadoExecutora --> [*]
```

## Estados de Fechamento — Exclusivos do N1 (Service Desk)

Os quatro estados abaixo são de uso exclusivo da fila de 1º nível no encerramento do chamado principal (Pai):

| Estado de Fechamento | Significado Operacional | Restrição |
| --- | --- | --- |
| **SOLUCIONADO 1º NÍVEL - Com Sucesso** | Quando o atendimento é concluído com sucesso no service desk, sem a necessidade de escalonar para outras filas | `USADO SOMENTE N1` |
| **SOLUCIONADO 1º NÍVEL - Sem Sucesso** | Quando o atendimento de nível 1 é concluído sem sucesso no service desk. | `USADO SOMENTE N1` |
| **DIRECIONADO PARA A FILA EXECUTORA - Com Sucesso** | Quando o chamado chegou no service desk e foi dividido com a fila de destino, como sistemas, n3, etc, e a solicitação foi efetividamente concluída | `USADO SOMENTE N1` |
| **DIRECIONADO PARA A FILA EXECUTORA - Sem Sucesso** | Quando o chamado chegou no service desk e foi dividido com a fila de destino, e não foi possível dar uma solução efetiva para esse atendimento. | `USADO SOMENTE N1` |

## Estados de Fechamento — Demais Filas (N2, N3 e Sistemas)

Estes estados são utilizados pelas filas executoras ao concluir um chamado filho. **O N1 não deve utilizar estes estados no chamado principal.**

| Estado de Fechamento | Significado Operacional | Restrição |
| --- | --- | --- |
| **FECHADO COM SUCESSO** | Usado quando o chamado for atendido com efetividade. status usado pelos n2 e filas executoras. | `NÃO PODE SER USADO PELO N1.` |
| **FECHADO SEM SUCESSO** | Todas as filas podem usar | `NÃO PODE SER USADO PELO N1.` |
| **FECHADO COM SOLUÇÃO DE CONTORNO** | Quando houve uma solução alternativa, mas precisa estar no radar da ti para uma solucão definitiva | `NÃO PODE SER USADO PELO N1.` |

!!! warning "Atenção ao fluxo do Fluig"
    Em chamados integrados ao **Fluig**, nunca utilize o estado `Pendente Usuário` (pois a automação não cadastra o solicitante no disparo). Utilize **Pendente Operação** e contate o usuário via Microsoft Teams.
