---
title: "Trilha de Integração (Onboarding)"
description: "Roteiro prático em 6 etapas para integração de novos analistas N1 e N2 na Central de Serviços."
---

# Trilha de Integração para Novos Analistas

Esta sequência recomendada organiza a curva de aprendizado desde o primeiro acesso ao OTRS/Ligero até a autonomia no atendimento e escalonamento entre N1, N2 e filas executoras.

## Roteiro em 6 Etapas

- [ ] **1. Entenda como o acervo funciona**
      Leia o [Guia de Passagem de Bastão](guia-passagem-bastao.md) para ver o mapa das áreas e a regra de precedência do Catálogo v5.0.
- [ ] **2. Aprenda a operar o OTRS/Ligero**
      Leia a [Introdução ao OTRS/Ligero](../workshops-e-treinamentos/introducao-otrs-ligero.md) (22 tópicos do primeiro login ao encerramento completo).
- [ ] **3. Percorra os 19 módulos da trilha de videoaulas**
      Siga a sequência numérica da [Trilha de Videoaulas](../workshops-e-treinamentos/trilha-videoaulas.md) ligando cada aula ao procedimento correspondente.
- [ ] **4. Consulte os 48 POPs por área**
      Pratique em cenário autorizado usando o [Índice de Procedimentos](../procedimentos/index.md) e o [Manual Consolidado](manual-central-servicos.md).
- [ ] **5. Classifique pelo Catálogo v5.0**
      Pesquise no [Catálogo de Serviços v5.0](../catalogo/index.md) os 375 itens N1, 28 rotinas gerais e 1.800 classificações de Incidente e Requisição.
- [ ] **6. Valide o aprendizado no Workshop e Quiz**
      Revise as regras de N2 regional, Oracle vs. CRM e Fluig e responda aos flashcards e quiz no [Workshop OTRS/Ligero](../workshops-e-treinamentos/workshop-otrs-ligero.md).

## Regras de Ouro da Operação

| Situação | Regra Obrigatória | Referência |
| --- | --- | --- |
| Divergência entre slide/vídeo e planilha | Prevalece sempre o **Catálogo de Serviços v5.0** | [Catálogo v5.0](../catalogo/index.md) |
| Chamado escalonado para outra fila | Manter o Pai em **Pendente Follow-Up** e **Monitorar** o Filho | [POP007](../procedimentos/01-gestao-de-chamados/pop007-monitoramento-de-chamados-filhos-e-retorno-ao-usuario.md) |
| Chamado de Fluig aguardando usuário | Nunca usar `Pendente Usuário`; usar **Pendente Operação** | [POP028](../procedimentos/04-fluig-e-oracle/pop028-tratamento-e-finalizacao-de-solicitacoes-fluig.md) |
| Chamado de Oracle CRM | Atendido direto no N1 (não mover para fila N1 Oracle) | [POP031](../procedimentos/04-fluig-e-oracle/pop031-triagem-inicial-de-solicitacoes-oracle.md) |
| Entrega de credenciais | Nunca enviar login e senha juntos na mesma mensagem | [POP015](../procedimentos/02-identidades-e-acessos/pop015-protecao-e-comunicacao-de-credenciais.md) |
