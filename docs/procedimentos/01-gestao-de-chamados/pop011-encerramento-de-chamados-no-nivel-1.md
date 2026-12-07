---
title: "POP011 — Encerramento de chamados no nível 1"
description: "Procedimento operacional padrão POP011: Encerramento de chamados no nível 1 (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Fluig
  - Revisão concluída
---

# POP011 — Encerramento de chamados no nível 1

<div class="pop-meta-bar">
  <span class="pop-code">POP011</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--ok">Revisão concluída</span>
</div>

## 1 Objetivo

Encerrar o chamado pai com resposta clara ao usuário e resultado correto.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Atendimento concluído ou motivo de encerramento definido.

Quando houver filhos, conclusão e resultado de cada demanda necessária conferidos.

## 4 Classificação e encaminhamento

Aplicar o serviço do sistema correspondente na aba Catálogo - Tipo. Este procedimento de apoio não cria novo serviço, fila ou obrigação de Fluig.

No encerramento, observar a aba Status de Fechamento: estados de Solucionado 1º Nível e Direcionado para a Fila Executora são do N1; Fechado com Sucesso, Fechado sem Sucesso e Fechado com Solução de Contorno não são estados do N1.

## 5 Execução

1. Abrir o pai e revisar o histórico, as evidências e o resultado das filas executoras.
2. Preparar uma resposta que explique o que foi realizado, o resultado obtido e eventuais orientações ao solicitante.
3. Selecionar Responder e a resposta padrão de finalização aplicável.
4. Preencher o texto; se houver imagem, explicar seu conteúdo em palavras.
5. Usar Solucionado 1º Nível para resolução direta ou Direcionado para a Fila Executora quando houve encaminhamento, com ou sem sucesso conforme o resultado real.
6. Conferir o destinatário e clicar em Enviar e-mail.
7. Verificar o registro da resposta e o estado final.

## 6 Validação e encerramento

Usuário recebeu a resposta de encerramento.

Resultado real coerente com o estado, sem credenciais na mensagem.

## 7 Exceções e limites

Não concluir apenas por nota interna.

Não encerrar com sucesso enquanto persistir o problema original sem tratamento ou contorno validado.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0047 — Como encerrar o chamado no N1.docx`
- `F0141 — Como encerrar o chamado no N1.pdf`
- `F0152 — Procedimento_Introducao_Analistas_OTRS.docx`

**Alterações nesta revisão:** Estados e nomenclatura reconciliados com Status de Fechamento B3:D6 do catálogo 5.0.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
