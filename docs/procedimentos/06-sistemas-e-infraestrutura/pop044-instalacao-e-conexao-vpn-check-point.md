---
title: "POP044 — Instalação e conexão VPN Check Point"
description: "Procedimento operacional padrão POP044: Instalação e conexão VPN Check Point (Sistemas e Infraestrutura)."
tags:
  - Sistemas e Infraestrutura
  - Fluig
  - Infraestrutura
  - Pendência de validação
---

# POP044 — Instalação e conexão VPN Check Point

<div class="pop-meta-bar">
  <span class="pop-code">POP044</span>
  <span>Versão 1.0</span>
  <span>Revisão 19/11/2026</span>
  <span>Sistemas e Infraestrutura</span>
  <span class="pop-badge pop-badge--warn">Pendência de validação</span>
</div>

!!! warning "Ponto em validação operacional"
    Confirmar gateway, versão do cliente e MFA vigentes antes de publicar como instrução de configuração pronta.

## 1 Objetivo

Preparar a conexão remota com a configuração aprovada por Networking.

## 2 Aplicação e responsabilidades

Service Desk na orientação e responsável técnico pelo sistema ou infraestrutura na execução autorizada.

Executar somente as ações permitidas ao perfil do analista e ao escopo autorizado. A coordenação define o responsável e o substituto para a operação.

## 3 Requisitos prévios

Acesso VPN autorizado e estação compatível.

Versão do cliente, gateway e método de autenticação confirmados com Networking.

## 4 Classificação e encaminhamento

- **Catálogo 5.0, Visão Usuário N1, linha 11: VPN Checkpoint - VPN — Reset de senha.**
  Atendido no N1: Não. Via Fluig: Não. Localidade: Só Local "Matriz (Sede SP)". Restrição de licença: Não.

> **Orientação do catálogo:** A redefinição da senha de acesso à VPN está vinculada à senha do login de rede. Portanto, ao atualizar a senha de rede, o acesso à VPN será automaticamente ajustado, já que ambos utilizam as mesmas credenciais de autenticação (usuário e senha).

- **Catálogo 5.0, Visão Usuário N1, linha 12: VPN Checkpoint - VPN — Criação de usuário.**
  Atendido no N1: Não. Via Fluig: Sim. Localidade: Só Local "Matriz (Sede SP)". Restrição de licença: Não.

> **Orientação do catálogo:** Dividir com a Fila: SD - N3 - Redes e Conectividade. Não é necessário bloquear no nome do analista.

- **Catálogo 5.0, Visão Usuário N1, linha 13: VPN Checkpoint - VPN — Bloqueio dos acessos.**
  Atendido no N1: Não. Via Fluig: Sim. Localidade: Só Local "Matriz (Sede SP)". Restrição de licença: Não.

> **Orientação do catálogo:** Dividir com a Fila: SD - N3 - Redes e Conectividade. Não é necessário bloquear no nome do analista.

Consultar também as linhas 14, 15, 16 da mesma aba para as variações do serviço.

## 5 Execução

1. Obter o instalador no canal oficial ou no pacote corporativo aprovado para a estação.
2. Instalar a opção Endpoint Security VPN conforme o pacote homologado.
3. Abrir o cliente e iniciar a criação da conexão.
4. Informar somente o gateway confirmado para o ambiente atual e selecionar o método de autenticação autorizado.
5. Conectar usando a própria conta e completar o segundo fator no canal configurado.
6. Confirmar que os recursos autorizados estão acessíveis e registrar o resultado.
7. Em falha persistente, encaminhar à fila SD - N3 - Redes e Conectividade conforme o catálogo.

## 6 Validação e encerramento

Gateway e método confirmados.

Acesso testado sem expor credencial ou segundo fator.

## 7 Exceções e limites

O endereço IP presente no manual antigo não foi confirmado no catálogo e não deve ser aplicado por suposição.

O catálogo informa que a senha VPN acompanha a senha de rede. Não redefinir uma senha VPN independente.

!!! note "Observação de auditoria documental"
    Confirmar gateway, versão do cliente e MFA vigentes antes de publicar como instrução de configuração pronta.

## 8 Referências e revisão

Referência de validação: Catálogo de Serviços Versão 5.0, fornecido em 19/11/2026. A conferência é documental e não equivale a teste em produção.

- `F0106 — Manual Remote Access - Check Point .pdf`

**Alterações nesta revisão:** Retirado gateway histórico como configuração definitiva e incorporada relação com senha de rede.

---

[Voltar ao índice de POPs](../index.md) · [Consultar Catálogo de Serviços v5.0](../../catalogo/index.md)
