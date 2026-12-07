---
title: "POP013 — Validação de solução parcial e de contorno"
description: "Procedimento operacional padrão POP013: Validação de solução parcial e de contorno (Gestão de Chamados)."
tags:
  - Gestão de Chamados
  - Fluig
  - Pendência de validação
---

# POP013 — Validação de solução parcial e de contorno

<div class="pop-meta-bar">
  <span class="pop-code">POP013</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Gestão de Chamados</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Homologar a política para falta de retorno em solução parcial e o acompanhamento da correção definitiva.

## 1 Objetivo

Validar se uma solução parcial atende à necessidade do usuário e registrar as limitações remanescentes.

## 2 Aplicação e responsabilidades

Analistas N1, N2 e filas executoras, conforme o estado e o escopo da atividade.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Contorno identificado e descrito tecnicamente.

Responsável pela solução definitiva ou pelo acompanhamento definido.

## 4 Classificação e encaminhamento

Aplicar o serviço do sistema correspondente na aba Catálogo - Tipo. Este procedimento de apoio não cria novo serviço, fila ou obrigação de Fluig.

No encerramento, observar a aba Status de Fechamento: estados de Solucionado 1º Nível e Direcionado para a Fila Executora são do N1; Fechado com Sucesso, Fechado sem Sucesso e Fechado com Solução de Contorno não são estados do N1.

## 5 Execução

1. Documentar o problema original, a alternativa proposta e o que permanece pendente.
2. Enviar ao usuário instruções de aplicação e pedir confirmação do resultado.
3. Registrar o retorno e acompanhar o prazo de validação segundo a regra aprovada para a fila.
4. Se o usuário confirmar que o erro permanece, retomar a análise ou escalar, mantendo o atendimento em acompanhamento.
5. Se houver contorno aceito, registrar a limitação e o próximo passo para a correção definitiva.
6. Aplicar o estado final compatível com a fila. Fechado com Solução de Contorno é destinado às demais filas, não ao N1.

## 6 Validação e encerramento

Resultado e limitações explicitados.

Sem confundir contorno, resolução definitiva e falta de retorno.

## 7 Exceções e limites

O documento antigo admite encerramento por ausência de retorno após três dias úteis em certas condições; não aplicar automaticamente até decidir a política com o gestor.

!!! note "Observação de auditoria documental"
    Homologar a política para falta de retorno em solução parcial e o acompanhamento da correção definitiva.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0058 — Procedimento de Fechamento de Chamados com Validação de Solução Parcial.docx`
- `F0148 — Procedimento de Fechamento de Chamados com Validação de Solução Parcial.pdf`
- `F0060 — Procedimento de Utilização dos Status de Chamado.docx`

**Alterações nesta revisão:** Eliminada a interpretação de que silêncio sempre representa aceite. Mantida a distinção entre contorno e solução definitiva.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
