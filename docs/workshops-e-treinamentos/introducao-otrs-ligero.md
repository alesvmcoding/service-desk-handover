---
title: "Introdução ao OTRS/Ligero para Novos Analistas"
description: "Guia em 22 seções para uso do OTRS/Ligero no dia a dia da Central de Serviços (N1 e N2)."
tags:
  - OTRS
  - Treinamento
  - Onboarding
---

# Introdução ao OTRS/Ligero para Novos Analistas

<div class="pop-meta-bar">
  <span class="pop-code">TREINAMENTO</span>
  <span>OTRS / Ligero</span>
  <span>Níveis N1 e N2</span>
  <span>22 seções</span>
</div>

## 1. Objetivo

Apresentar os procedimentos básicos do **OTRS/Ligero** para novos analistas de N1 e N2, do primeiro login ao encerramento do chamado. O roteiro segue a sequência aplicada durante o treinamento prático da Central de Serviços.

## 2. Acesso ao sistema

O OTRS usa autenticação integrada ao Active Directory (AD). Entre com o mesmo usuário e senha da estação de trabalho:

1. Abra `https://helpdesk-otrs.organizacao.exemplo/` no navegador.
2. Informe o login de rede e a senha.
3. Clique em **Login**.

!!! warning "Usuário e senha corretos sem acesso"
    Se a senha estiver certa e o login falhar, o usuário pode estar fora do grupo correto no AD. Solicite a conferência do grupo antes de insistir no acesso.

## 3. Painel principal

Depois do login, o painel mostra as filas habilitadas, a quantidade de chamados por estado (`Novo`, `Aberto`, `Em Atendimento`) e os chamados bloqueados no seu nome. Você pode adicionar, remover ou reordenar blocos no painel conforme a rotina da sua fila.

## 4. Regra para atender solicitações

Peça o número do chamado antes de iniciar qualquer atendimento por e-mail, chat ou ferramenta OTRS. Se um coordenador pedir uma ação urgente sem chamado aberto, o próprio analista registra o ticket no OTRS para manter o histórico e contabilizar o atendimento nos relatórios.

## 5. Criação de um chamado

1. No menu superior, clique no ícone de telefone (**Novo Chamado via Fone**).
2. Preencha os campos obrigatórios abaixo.
3. Clique em **Criar**.

### 5.1 Tipo de chamado (Incidente vs. Requisição)

| Tipo | Quando escolher | Exemplos |
| --- | --- | --- |
| **Incidente** | Interrupção inesperada que para ou prejudica o trabalho do usuário | Queda de energia, queda de internet, equipamento queimado |
| **Requisição** | Pedido de informação, acesso, serviço ou ação planejada | Dúvida, solicitação de acesso, manutenção preventiva |

### 5.2 Campos obrigatórios

| Campo | Como preencher |
| --- | --- |
| Tipo | `Incidente` ou `Requisição` |
| Usuário Cliente | E-mail do solicitante |
| Para a Fila | Fila responsável pelo atendimento |
| Serviço | Serviço compatível no Catálogo v5.0 (define o SLA automaticamente) |
| Proprietário | Analista responsável |
| Assunto | Título curto e objetivo |
| Texto | Relato detalhado do usuário |
| Departamento | Departamento do **solicitante** |
| Localidade | Localidade do **solicitante** (consultável no perfil do Teams) |

## 6. Proprietário do chamado

Ao assumir um chamado, defina seu próprio nome como proprietário. Se a lista de atendentes não atualizar de imediato, clique no ícone **Refresh** ao lado do campo.

## 7. Recebimento de chamados

Novos analistas não puxam chamados direto da fila. Avise no canal da equipe que está disponível e aguarde o direcionamento feito pelo responsável pela distribuição.

### 7.1 Indicadores de cadeado no topo

| Indicador | Significado |
| --- | --- |
| Cadeado com notificação | Chamado bloqueado no seu nome com atualização nova |
| Cadeado sem notificação | Chamados atualmente bloqueados no seu nome |

Se o ícone de cadeado não aparecer no painel, não é falha de acesso: ele só aparece quando há chamados bloqueados no seu usuário.

## 8. Classificação do chamado

Antes de tratar qualquer ticket recebido, confira se **Tipo**, **Serviço**, **SLA**, **Departamento**, **Localidade** e **Próximo estado** batem com o pedido do usuário.

## 9. Início do atendimento

Os chamados chegam com o estado **Aberto**. Só mude para **Em Atendimento** na hora em que for realmente trabalhar no caso, porque essa mudança dispara um aviso ao usuário informando que a análise começou.

## 10. Escalonamento de chamados

Quando o N1 não tiver permissão ou escopo para resolver (como manutenção física de hardware feita pelo N2):

1. Abra o chamado e clique em **Dividir** -> **Chamado via Fone**.
2. Escolha a fila executora, confira o serviço e mantenha o departamento e a localidade do chamado original.
3. Crie o **chamado filho** e ative **Monitorar** dentro dele para receber avisos de retorno.
4. Volte ao **chamado pai** e altere o estado para **Pendente Follow-Up**.

## 11. Chamado pai e chamado filho

O **chamado pai** fica com o N1 até a resposta final ao usuário. O **chamado filho** passa para a fila executora, que assume a execução técnica enquanto o pai aguarda em **Pendente Follow-Up**.

## 12. Atendimento pelo N2

Ao receber um chamado filho:

1. Confira a classificação e valide o pedido.
2. Mude o estado para **Em Atendimento** ao começar a atuar.
3. Execute o serviço, registre o que foi feito e feche o chamado filho.

## 13. Bloqueio do chamado

Antes de fechar um chamado no N2, confirme que ele está atribuído e bloqueado no seu nome. No menu **Outros**, se aparecer a opção **Desbloquear**, o chamado já está bloqueado.

## 14. Estados de encerramento (N2 e executoras)

| Estado | Quando aplicar |
| --- | --- |
| **Fechado com Sucesso** | Pedido resolvido por completo |
| **Fechado sem Sucesso** | Meios disponíveis esgotados sem resolução |
| **Fechado com Solução de Contorno** | Alternativa entregue para o usuário continuar trabalhando enquanto aguarda a solução definitiva (ex.: computador reserva) |
| **Fechado pela API** | Fechamento automático por integração |

## 15. Finalização pelo N2

Escreva na nota de fechamento exatamente o que foi feito e testado (por exemplo: manutenção preventiva, troca de pasta térmica e testes de funcionamento). O N1 vai usar esse texto para responder ao solicitante.

## 16. Finalização pelo N1

Quando o filho for encerrado:

1. Abra a notificação e leia a nota de fechamento no chamado filho para ter certeza de que a explicação está clara.
2. Volte ao chamado pai, clique em **Responder** e adapte a resposta padrão ao contexto do usuário.
3. Escolha o estado de fechamento do N1 e envie.

## 17. Estados de fechamento do N1

- **Solucionado 1º Nível (Com ou Sem Sucesso):** quando o próprio N1 resolveu sem dividir para outra fila.
- **Direcionado para Fila Executora (Com ou Sem Sucesso):** quando houve chamado filho; o resultado do pai deve repetir o resultado do filho.

## 18. Histórico do chamado

O histórico guarda a mensagem inicial, notificações, notas internas, vínculo entre pai e filho, resposta final e fechamento.

## 19. Fluxo resumido do atendimento

```mermaid
flowchart TD
    A[Solicitação do Usuário] --> B[Verificar Chamado e Classificar]
    B --> C{N1 consegue resolver?}
    C -->|Sim| D[Em Atendimento]
    D --> E[Solucionar e Registrar Evidências]
    E --> F[Responder Usuário e Encerrar no N1]
    C -->|Não| G[Dividir Chamado para Fila Executora]
    G --> H[Monitorar Filho + Pai em Pendente Follow-Up]
    H --> I[N2 / N3 / Sistemas Executa e Fecha Filho]
    I --> J[N1 Valida Retorno no Filho]
    J --> K[Responder Usuário e Fechar Pai]
```

## 20. Boas práticas do treinamento

- Peça o número do chamado antes de atender pedidos soltos em chat e registre solicitações recebidas por canais informais.
- Use **Em Atendimento** apenas quando começar a tratativa de fato.
- Mantenha sempre o Pai em **Pendente Follow-Up** e o Filho em **Monitorar** quando houver escalonamento.
- Revise a resposta da fila executora antes de enviar ao usuário final.

## 21. Pontos de atenção

- **Distribuição de fila:** aguarde o direcionamento do responsável depois de avisar disponibilidade.
- **Ícone de cadeado ausente:** só aparece quando existem tickets bloqueados no seu nome.
- **Comunicação N2 -> N1:** o texto do N2 precisa estar compreensível para o N1 repassar ao solicitante sem ruído.

## 22. Apoio e dúvidas

Em caso de dúvida sobre classificação, permissões ou exceções de fila, consulte a liderança técnica da Central de Serviços pelos canais internos antes de mover ou encerrar o chamado.

---

[Voltar para Workshops e Trilhas](index.md) · [Abrir Workshop OTRS/Ligero com Quiz](workshop-otrs-ligero.md)
