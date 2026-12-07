(function () {
  const FLASHCARDS = [
    {
      tag: "Fluxo Pai / Filho",
      front: "Após dividir um chamado filho para uma fila executora, qual deve ser o estado do chamado PAI?",
      back: "Pendente Follow-Up — além de marcar o botão Monitorar dentro do chamado filho para receber notificações.",
    },
    {
      tag: "Oracle vs. CRM",
      front: "Chamados de Oracle CRM devem ser movidos para a fila SD - N1 - Oracle?",
      back: "Não. Apesar de ser da suíte Oracle, o CRM é atendido diretamente no N1; só escala via filho para SD - Sistemas - Oracle CRM se o N1 não resolver.",
    },
    {
      tag: "Regra do Fluig",
      front: "Por que nunca usar o estado 'Pendente Usuário' em chamados do Fluig?",
      back: "Porque a automação não cadastra o e-mail do solicitante no fluxo do Fluig. Utilize 'Pendente Operação' e contate via Teams.",
    },
    {
      tag: "Estado Em Atendimento",
      front: "Quando alterar um chamado recebido como 'Aberto' para 'Em Atendimento'?",
      back: "Apenas quando o analista iniciar efetivamente a análise/execução, pois a mudança dispara notificação ao usuário.",
    },
    {
      tag: "Movimentação Oracle",
      front: "Como encaminhar um chamado exclusivamente Oracle (exceto CRM) para a fila SD - N1 - Oracle?",
      back: "Mover o chamado diretamente (nunca dividir se for apenas Oracle) e deixá-lo EM ABERTO e DESBLOQUEADO.",
    },
    {
      tag: "Fechamento N1 vs. N2",
      front: "O analista N1 pode encerrar o chamado Pai com o estado 'Fechado com Sucesso'?",
      back: "Não. Esse estado é exclusivo das filas N2/Executoras no filho. O N1 usa 'Solucionado 1º Nível' ou 'Direcionado para Fila Executora'.",
    },
    {
      tag: "N2 no mesmo estado",
      front: "Um chamado N2 da sua localidade chegou na fila N1 e você tem alçada para resolver. Deve criar filho?",
      back: "Não. Resolva e encerre diretamente no N1 sem criar um chamado filho desnecessário.",
    },
    {
      tag: "Credenciais (POP015)",
      front: "Qual a regra de segurança ao entregar login e senha redefinidos ao usuário?",
      back: "Nunca enviar usuário e senha juntos na mesma mensagem e nunca manter senhas registradas no histórico do chamado.",
    },
  ];

  const QUIZ = [
    {
      q: "1. Você recebeu um chamado que exige atuação presencial do suporte regional N2 de outro estado. Qual é a sequência correta no OTRS?",
      opts: [
        "Mover o chamado original para a fila N2 do estado e desbloquear.",
        "Dividir chamado filho via Fone para a fila N2 do estado, clicar em Monitorar no filho e alterar o PAI para Pendente Follow-Up.",
        "Encerrar o chamado no N1 como Direcionado e pedir ao usuário para abrir outro ticket.",
      ],
      ans: 1,
      exp: "Escalonamentos fora do N1 devem manter o chamado PAI em Pendente Follow-Up com o FILHO monitorado para garantir rastreabilidade e retorno ao usuário.",
    },
    {
      q: "2. Um chamado trata exclusivamente de uma solicitação no Oracle ERP (não é CRM). Como proceder?",
      opts: [
        "Mover o chamado para SD - N1 - Oracle, deixando-o EM ABERTO e DESBLOQUEADO.",
        "Dividir um chamado filho para SD - N1 - Oracle e manter o PAI em Pendente Follow-Up.",
        "Bloquear no nome do analista N1 e aguardar resposta por e-mail.",
      ],
      ans: 0,
      exp: "Demandas exclusivamente Oracle (exceto CRM) devem ser movidas (nunca divididas) para SD - N1 - Oracle, mantendo-as abertas e desbloqueadas.",
    },
    {
      q: "3. Chegou um chamado com três solicitações juntas: criação no Fluig + e-mail + acesso ao Oracle. A regra permite dividir filho para a fila Oracle?",
      opts: [
        "Não, nunca se divide para Oracle em nenhuma hipótese.",
        "Sim, chamados com múltiplas solicitações são a exceção que permite dividir um filho específico para Oracle.",
        "Apenas se o chamado estiver fechado antes.",
      ],
      ans: 1,
      exp: "Quando um único ticket reúne demandas de múltiplas frentes (ex.: Fluig + e-mail + Oracle), é permitido dividir um chamado filho para a fila Oracle.",
    },
    {
      q: "4. Ao tratar um chamado de Oracle CRM no N1, qual afirmação está correta?",
      opts: [
        "Mover imediatamente para SD - N1 - Oracle porque CRM é da Oracle.",
        "Tentar resolver direto no N1; caso não seja possível sanar, dividir filho para SD - Sistemas - Oracle CRM e monitorar.",
        "Solicitar ao usuário que envie e-mail diretamente para o fornecedor.",
      ],
      ans: 1,
      exp: "O CRM é da suíte Oracle, mas não é atendido pela fila N1 Oracle. O N1 trata inicialmente e só divide para SD - Sistemas - Oracle CRM se necessário.",
    },
    {
      q: "5. Em uma solicitação vinda do Fluig, você precisa de uma informação complementar do solicitante. Qual estado deve aplicar?",
      opts: [
        "Pendente Usuário.",
        "Pendente Fornecedor.",
        "Pendente Operação, entrando em contato com o solicitante pelo Microsoft Teams.",
      ],
      ans: 2,
      exp: "No Fluig não se usa Pendente Usuário porque a automação não cadastra o e-mail do solicitante; usa-se Pendente Operação + contato via Teams.",
    },
    {
      q: "6. O N2 finalizou o chamado filho descrevendo a solução técnica. O que o N1 deve fazer no chamado PAI?",
      opts: [
        "Verificar se o filho está claro, retornar ao PAI, clicar em Responder, adaptar a explicação ao usuário e escolher 'Direcionado para Fila Executora - Com/Sem Sucesso'.",
        "Encerrar o PAI imediatamente com a frase 'Encerrado com sucesso' sem notificar o usuário.",
        "Usar o estado 'Fechado com Sucesso' no chamado PAI.",
      ],
      ans: 0,
      exp: "O N1 valida a clareza da nota técnica do N2, responde ao solicitante no PAI e aplica o estado exclusivo de fechamento do N1 correspondente ao resultado do filho.",
    },
    {
      q: "7. Você está disponível e percebe vários chamados novos na fila geral, mas sem direcionamento da coordenação. O que fazer?",
      opts: [
        "Puxar os chamados da fila diretamente para agilizar.",
        "Comunicar disponibilidade no canal da equipe e aguardar o direcionamento conforme fluxo de distribuição.",
        "Pegar um chamado já bloqueado por outro colega que esteja ocupado.",
      ],
      ans: 1,
      exp: "Puxar chamados sem direcionamento ou assumir chamados bloqueados por outro analista quebra a sequência operacional e gera atendimentos duplicados.",
    },
    {
      q: "8. Ao criar um chamado via Fone, os campos Departamento e Localidade devem refletir:",
      opts: [
        "A unidade onde o analista N1 está alocado.",
        "Sempre os dados do usuário solicitante.",
        "Podem ficar em branco quando o SLA já estiver preenchido.",
      ],
      ans: 1,
      exp: "Departamento e Localidade sempre correspondem aos dados cadastrais do solicitante (consultáveis no perfil do Teams), nunca do analista.",
    },
  ];

  function initWorkshopWidgets() {
    const fcRoot = document.getElementById("workshop-flashcards");
    if (fcRoot && fcRoot.dataset.mounted !== "true") {
      fcRoot.dataset.mounted = "true";
      fcRoot.innerHTML = `
        <div class="fc-header">
          <h3>Cartões de Revisão Rápida (clique para revelar a resposta)</h3>
        </div>
        <div class="fc-grid">
          ${FLASHCARDS.map(
            (c, i) => `
            <button type="button" class="fc-card" data-idx="${i}" data-flipped="false" aria-pressed="false">
              <span class="fc-card__tag">${c.tag}</span>
              <span class="fc-card__body">${c.front}</span>
              <span class="fc-card__hint">Clique para ver a regra</span>
            </button>`
          ).join("")}
        </div>
      `;
      fcRoot.querySelectorAll(".fc-card").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = FLASHCARDS[Number(btn.dataset.idx)];
          const flipped = btn.dataset.flipped === "true";
          btn.dataset.flipped = flipped ? "false" : "true";
          btn.setAttribute("aria-pressed", flipped ? "false" : "true");
          btn.querySelector(".fc-card__body").textContent = flipped ? item.front : item.back;
          btn.querySelector(".fc-card__hint").textContent = flipped ? "Clique para ver a regra" : "Resposta · clique para voltar";
        });
      });
    }

    const qzRoot = document.getElementById("workshop-quiz");
    if (qzRoot && qzRoot.dataset.mounted !== "true") {
      qzRoot.dataset.mounted = "true";
      let idx = 0;
      let score = 0;
      let answered = false;

      function renderQuiz() {
        if (idx >= QUIZ.length) {
          const pct = Math.round((score / QUIZ.length) * 100);
          qzRoot.innerHTML = `
            <div class="qz-box">
              <div class="qz-header">
                <h3>Resultado do Quiz de Fixação</h3>
                <span class="pop-badge ${pct >= 75 ? "pop-badge--ok" : "pop-badge--warn"}">${score}/${QUIZ.length} (${pct}%)</span>
              </div>
              <p>${
                pct >= 75
                  ? "Você acertou a maior parte dos cenários de OTRS/Ligero, Pai/Filho, Oracle e Fluig."
                  : "Revise os módulos 3 e 4 acima e refaça o quiz para fixar as regras de exceção."
              }</p>
              <button type="button" class="pb-btn pb-btn--primary" id="qz-restart">Refazer Quiz</button>
            </div>
          `;
          document.getElementById("qz-restart").addEventListener("click", () => {
            idx = 0;
            score = 0;
            answered = false;
            renderQuiz();
          });
          return;
        }

        const item = QUIZ[idx];
        qzRoot.innerHTML = `
          <div class="qz-box">
            <div class="qz-header">
              <h3>Quiz Situacional OTRS / Ligero</h3>
              <span class="pop-code">Questão ${idx + 1} de ${QUIZ.length} · Pontos: ${score}</span>
            </div>
            <p class="qz-q-title">${item.q}</p>
            <div class="qz-options">
              ${item.opts.map((opt, i) => `<button type="button" class="qz-opt" data-opt="${i}">${opt}</button>`).join("")}
            </div>
            <div id="qz-fb" class="qz-feedback" hidden></div>
            <div class="qz-footer">
              <small>Selecione uma alternativa para validar a regra.</small>
              <button type="button" class="pb-btn pb-btn--primary" id="qz-next" disabled>${
                idx === QUIZ.length - 1 ? "Ver Resultado" : "Próxima Questão"
              }</button>
            </div>
          </div>
        `;

        qzRoot.querySelectorAll(".qz-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (answered) return;
            answered = true;
            const chosen = Number(btn.dataset.opt);
            const isRight = chosen === item.ans;
            if (isRight) score += 1;

            qzRoot.querySelectorAll(".qz-opt").forEach((b, bIdx) => {
              b.disabled = true;
              if (bIdx === item.ans) b.classList.add("qz-opt--correct");
              else if (bIdx === chosen && !isRight) b.classList.add("qz-opt--wrong");
            });

            const fb = document.getElementById("qz-fb");
            fb.hidden = false;
            fb.innerHTML = `<strong>${isRight ? "Correto." : "Atenção à regra."}</strong> ${item.exp}`;
            document.getElementById("qz-next").disabled = false;
          });
        });

        document.getElementById("qz-next").addEventListener("click", () => {
          idx += 1;
          answered = false;
          renderQuiz();
        });
      }

      renderQuiz();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWorkshopWidgets);
  } else {
    initWorkshopWidgets();
  }
})();
