(function () {
  const PAGE_SIZE = 25;

  function normalizeText(value) {
    return (value || "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function escapeHtml(str) {
    return (str || "")
      .toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function badgeBool(val) {
    const norm = normalizeText(val).trim();
    if (norm === "sim") return '<span class="pop-badge pop-badge--ok">Sim</span>';
    if (norm === "nao" || norm === "não") return '<span class="pop-badge pop-badge--warn">Não</span>';
    return escapeHtml(val || "—");
  }

  function badgeClassif(val) {
    const norm = normalizeText(val);
    if (norm.includes("incidente")) return '<span class="pop-badge pop-badge--err">Incidente</span>';
    return '<span class="pop-badge pop-badge--info">Requisição</span>';
  }

  async function initCatalogApp() {
    const root = document.getElementById("catalogo-app");
    if (!root || root.dataset.mounted === "true") return;
    root.dataset.mounted = "true";

    const dataBase = root.dataset.dataBase || "../assets/data/";

    let datasets;
    try {
      if (window.__CATALOGO_V5__ && Array.isArray(window.__CATALOGO_V5__.n1)) {
        datasets = window.__CATALOGO_V5__;
      } else {
        const [n1, geral, tipos] = await Promise.all([
          fetch(dataBase + "catalogo-n1.json").then((r) => {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          }),
          fetch(dataBase + "catalogo-geral.json").then((r) => {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          }),
          fetch(dataBase + "catalogo-tipos.json").then((r) => {
            if (!r.ok) throw new Error("HTTP " + r.status);
            return r.json();
          }),
        ]);
        datasets = { n1, geral, tipos };
      }
    } catch (err) {
      root.innerHTML =
        '<div class="cat-empty"><strong>Não foi possível carregar os dados do Catálogo v5.0.</strong><p>Verifique se os arquivos JSON estão disponíveis em <code>' +
        escapeHtml(dataBase) +
        "</code> (" +
        escapeHtml(err.message) +
        ").</p></div>";
      return;
    }

    const state = {
      tab: "n1",
      query: "",
      filterFluig: "all",
      filterN1: "all",
      filterClassif: "all",
      filterService: "all",
      page: 1,
    };

    const uniqueServicesN1 = Array.from(new Set(datasets.n1.map((x) => x.servico).filter(Boolean))).sort();
    const uniqueRaizes = Array.from(new Set(datasets.tipos.map((x) => x.raiz).filter(Boolean))).sort();

    function getFiltered() {
      const q = normalizeText(state.query.trim());
      if (state.tab === "n1") {
        return datasets.n1.filter((item) => {
          if (state.filterFluig !== "all" && normalizeText(item.viaFluig) !== state.filterFluig) return false;
          if (state.filterN1 !== "all" && normalizeText(item.tratadoN1) !== state.filterN1) return false;
          if (state.filterService !== "all" && item.servico !== state.filterService) return false;
          if (q) {
            const hay = normalizeText(
              [item.servico, item.solicitacao, item.observacoes, item.acessos, item.procedimento, item.popCode].join(" ")
            );
            if (!hay.includes(q)) return false;
          }
          return true;
        });
      }
      if (state.tab === "geral") {
        return datasets.geral.filter((item) => {
          if (state.filterN1 !== "all" && normalizeText(item.tratadoN1) !== state.filterN1) return false;
          if (q) {
            const hay = normalizeText([item.sistema, item.catalogo, item.observacoes, item.procedimento].join(" "));
            if (!hay.includes(q)) return false;
          }
          return true;
        });
      }
      return datasets.tipos.filter((item) => {
        if (state.filterClassif !== "all" && normalizeText(item.classificacao) !== state.filterClassif) return false;
        if (state.filterService !== "all" && item.raiz !== state.filterService) return false;
        if (q) {
          const hay = normalizeText([item.caminho, item.nome, item.classificacao].join(" "));
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function render() {
      const items = getFiltered();
      const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * PAGE_SIZE;
      const slice = items.slice(start, start + PAGE_SIZE);

      let controlsHtml = "";
      if (state.tab === "n1") {
        controlsHtml = `
          <div class="cat-field">
            <label for="cat-q">Buscar serviço, solicitação ou fila</label>
            <input id="cat-q" type="search" value="${escapeHtml(state.query)}" placeholder="Ex.: Oracle, VPN, reset, Fluig, Power BI">
          </div>
          <div class="cat-field">
            <label for="cat-srv">Serviço</label>
            <select id="cat-srv">
              <option value="all">Todos os serviços (${uniqueServicesN1.length})</option>
              ${uniqueServicesN1.map((s) => `<option value="${escapeHtml(s)}" ${state.filterService === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
            </select>
          </div>
          <div class="cat-field">
            <label for="cat-fluig">Via Fluig?</label>
            <select id="cat-fluig">
              <option value="all" ${state.filterFluig === "all" ? "selected" : ""}>Todos</option>
              <option value="sim" ${state.filterFluig === "sim" ? "selected" : ""}>Sim</option>
              <option value="nao" ${state.filterFluig === "nao" ? "selected" : ""}>Não</option>
            </select>
          </div>
          <div class="cat-field">
            <label for="cat-n1">Atendido no N1?</label>
            <select id="cat-n1">
              <option value="all" ${state.filterN1 === "all" ? "selected" : ""}>Todos</option>
              <option value="sim" ${state.filterN1 === "sim" ? "selected" : ""}>Sim</option>
              <option value="nao" ${state.filterN1 === "nao" ? "selected" : ""}>Não</option>
            </select>
          </div>
          <button type="button" class="cat-reset-btn" id="cat-reset">Limpar</button>
        `;
      } else if (state.tab === "geral") {
        controlsHtml = `
          <div class="cat-field">
            <label for="cat-q">Buscar procedimento geral ou workshop</label>
            <input id="cat-q" type="search" value="${escapeHtml(state.query)}" placeholder="Ex.: Workshop, bloqueio, monitoramento, senha">
          </div>
          <div class="cat-field">
            <label for="cat-n1">Tratado direto no N1?</label>
            <select id="cat-n1">
              <option value="all" ${state.filterN1 === "all" ? "selected" : ""}>Todos</option>
              <option value="sim" ${state.filterN1 === "sim" ? "selected" : ""}>Sim</option>
              <option value="nao" ${state.filterN1 === "nao" ? "selected" : ""}>Não</option>
            </select>
          </div>
          <div></div>
          <div></div>
          <button type="button" class="cat-reset-btn" id="cat-reset">Limpar</button>
        `;
      } else {
        controlsHtml = `
          <div class="cat-field">
            <label for="cat-q">Buscar caminho de serviço (TI::...)</label>
            <input id="cat-q" type="search" value="${escapeHtml(state.query)}" placeholder="Ex.: Oracle Cloud, Rede, SGU, Data Science">
          </div>
          <div class="cat-field">
            <label for="cat-srv">Categoria raiz</label>
            <select id="cat-srv">
              <option value="all">Todas (${uniqueRaizes.length})</option>
              ${uniqueRaizes.map((s) => `<option value="${escapeHtml(s)}" ${state.filterService === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
            </select>
          </div>
          <div class="cat-field">
            <label for="cat-cls">Classificação ITIL</label>
            <select id="cat-cls">
              <option value="all" ${state.filterClassif === "all" ? "selected" : ""}>Todas</option>
              <option value="incidente" ${state.filterClassif === "incidente" ? "selected" : ""}>Incidente</option>
              <option value="requisicao" ${state.filterClassif === "requisicao" ? "selected" : ""}>Requisição</option>
            </select>
          </div>
          <div></div>
          <button type="button" class="cat-reset-btn" id="cat-reset">Limpar</button>
        `;
      }

      let tableHtml = "";
      if (slice.length === 0) {
        tableHtml = `
          <div class="cat-empty">
            <p><strong>Nenhum registro encontrado com os filtros atuais.</strong></p>
            <button type="button" class="pb-btn pb-btn--secondary" id="cat-empty-reset">Redefinir filtros</button>
          </div>
        `;
      } else if (state.tab === "n1") {
        tableHtml = `
          <table class="cat-table">
            <thead>
              <tr>
                <th>Linha</th>
                <th>Serviço</th>
                <th>Solicitação</th>
                <th>Via Fluig</th>
                <th>N1</th>
                <th>Observações / Encaminhamento</th>
                <th>POP</th>
              </tr>
            </thead>
            <tbody>
              ${slice
                .map(
                  (it) => `
                <tr>
                  <td><code>#${it.linha}</code></td>
                  <td><strong>${escapeHtml(it.servico)}</strong></td>
                  <td>${escapeHtml(it.solicitacao)}</td>
                  <td>${badgeBool(it.viaFluig)}</td>
                  <td>${badgeBool(it.tratadoN1)}</td>
                  <td class="cat-obs">${escapeHtml(it.observacoes || "—")}${
                    it.localidade && !normalizeText(it.localidade).includes("qualquer") && normalizeText(it.localidade) !== "a desenvolver"
                      ? `<br><small>Localidade: ${escapeHtml(it.localidade)}</small>`
                      : ""
                  }</td>
                  <td>${it.popUrl ? `<a class="cat-pop-link" href="${escapeHtml(it.popUrl)}">${escapeHtml(it.popCode)}</a>` : "—"}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        `;
      } else if (state.tab === "geral") {
        tableHtml = `
          <table class="cat-table">
            <thead>
              <tr>
                <th>Linha</th>
                <th>Sistema</th>
                <th>Procedimento / Workshop</th>
                <th>N1</th>
                <th>Observações</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              ${slice
                .map(
                  (it) => `
                <tr>
                  <td><code>#${it.linha}</code></td>
                  <td><strong>${escapeHtml(it.sistema)}</strong></td>
                  <td>${escapeHtml(it.catalogo)}</td>
                  <td>${badgeBool(it.tratadoN1)}</td>
                  <td class="cat-obs">${escapeHtml(it.observacoes || "—")}</td>
                  <td>${it.linkPortal ? `<a class="cat-pop-link" href="${escapeHtml(it.linkPortal)}">Abrir</a>` : "—"}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        `;
      } else {
        tableHtml = `
          <table class="cat-table">
            <thead>
              <tr>
                <th>Caminho Completo no OTRS</th>
                <th>Serviço</th>
                <th>Classificação</th>
              </tr>
            </thead>
            <tbody>
              ${slice
                .map(
                  (it) => `
                <tr>
                  <td><code>${escapeHtml(it.caminho)}</code></td>
                  <td>${escapeHtml(it.nome)}</td>
                  <td>${badgeClassif(it.classificacao)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        `;
      }

      root.innerHTML = `
        <div class="cat-shell">
          <div class="cat-tabs" role="tablist" aria-label="Abas do Catálogo v5.0">
            <button type="button" class="cat-tab" role="tab" aria-selected="${state.tab === "n1"}" data-tab="n1">
              Visão Usuário (N1) <span class="cat-tab__count">${datasets.n1.length}</span>
            </button>
            <button type="button" class="cat-tab" role="tab" aria-selected="${state.tab === "geral"}" data-tab="geral">
              Procedimentos Gerais & Workshops <span class="cat-tab__count">${datasets.geral.length}</span>
            </button>
            <button type="button" class="cat-tab" role="tab" aria-selected="${state.tab === "tipos"}" data-tab="tipos">
              Taxonomia Incidente / Requisição <span class="cat-tab__count">${datasets.tipos.length}</span>
            </button>
          </div>
          <div class="cat-controls">${controlsHtml}</div>
          <div class="cat-status-bar">
            <span>Exibindo <strong>${slice.length ? start + 1 : 0}–${start + slice.length}</strong> de <strong>${items.length}</strong> registros filtrados</span>
            <span>Página ${state.page} de ${totalPages}</span>
          </div>
          <div class="cat-table-wrap">${tableHtml}</div>
          <div class="cat-pagination">
            <span>Dica: use os filtros combinados para validar obrigatoriedade de Fluig e escopo N1.</span>
            <div class="cat-page-btns">
              <button type="button" class="cat-page-btn" id="cat-prev" ${state.page <= 1 ? "disabled" : ""}>Anterior</button>
              <button type="button" class="cat-page-btn" id="cat-next" ${state.page >= totalPages ? "disabled" : ""}>Próxima</button>
            </div>
          </div>
        </div>
      `;

      // Bind events
      root.querySelectorAll(".cat-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.tab = btn.dataset.tab;
          state.page = 1;
          state.filterService = "all";
          state.filterFluig = "all";
          state.filterN1 = "all";
          state.filterClassif = "all";
          render();
        });
      });

      const qInput = document.getElementById("cat-q");
      if (qInput) {
        qInput.addEventListener("input", (e) => {
          const pos = e.target.selectionStart;
          state.query = e.target.value;
          state.page = 1;
          render();
          const newInput = document.getElementById("cat-q");
          if (newInput) {
            newInput.focus();
            try {
              newInput.setSelectionRange(pos, pos);
            } catch (_) {}
          }
        });
      }

      const srvSel = document.getElementById("cat-srv");
      if (srvSel) {
        srvSel.addEventListener("change", (e) => {
          state.filterService = e.target.value;
          state.page = 1;
          render();
        });
      }

      const fluigSel = document.getElementById("cat-fluig");
      if (fluigSel) {
        fluigSel.addEventListener("change", (e) => {
          state.filterFluig = e.target.value;
          state.page = 1;
          render();
        });
      }

      const n1Sel = document.getElementById("cat-n1");
      if (n1Sel) {
        n1Sel.addEventListener("change", (e) => {
          state.filterN1 = e.target.value;
          state.page = 1;
          render();
        });
      }

      const clsSel = document.getElementById("cat-cls");
      if (clsSel) {
        clsSel.addEventListener("change", (e) => {
          state.filterClassif = e.target.value;
          state.page = 1;
          render();
        });
      }

      const resetFn = () => {
        state.query = "";
        state.filterFluig = "all";
        state.filterN1 = "all";
        state.filterClassif = "all";
        state.filterService = "all";
        state.page = 1;
        render();
      };

      const resetBtn = document.getElementById("cat-reset");
      if (resetBtn) resetBtn.addEventListener("click", resetFn);
      const emptyResetBtn = document.getElementById("cat-empty-reset");
      if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFn);

      const prevBtn = document.getElementById("cat-prev");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (state.page > 1) {
            state.page -= 1;
            render();
          }
        });
      }

      const nextBtn = document.getElementById("cat-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (state.page < totalPages) {
            state.page += 1;
            render();
          }
        });
      }
    }

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCatalogApp);
  } else {
    initCatalogApp();
  }
})();
