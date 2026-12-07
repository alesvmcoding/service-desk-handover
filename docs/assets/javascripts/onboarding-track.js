(function () {
  const STORAGE_KEY = "sd_onboarding_v1";
  const NAME_PREFIX = "SD_ONBOARDING_V1:";

  const STAGES = [
    {
      id: "1",
      title: "Guia de Passagem de Bastão",
      href: "guia-e-manual/guia-passagem-bastao.html",
      match: function (p) {
        return p.endsWith("/guia-e-manual/guia-passagem-bastao.html");
      },
    },
    {
      id: "2",
      title: "Introdução ao OTRS/Ligero",
      href: "workshops-e-treinamentos/introducao-otrs-ligero.html",
      match: function (p) {
        return p.endsWith("/workshops-e-treinamentos/introducao-otrs-ligero.html");
      },
    },
    {
      id: "3",
      title: "Trilha de Videoaulas (19 módulos)",
      href: "workshops-e-treinamentos/trilha-videoaulas.html",
      match: function (p) {
        return p.endsWith("/workshops-e-treinamentos/trilha-videoaulas.html");
      },
    },
    {
      id: "4",
      title: "Procedimentos Operacionais (48 POPs)",
      href: "procedimentos/index.html",
      match: function (p) {
        return p.indexOf("/procedimentos/") !== -1;
      },
    },
    {
      id: "5",
      title: "Catálogo de Serviços v5.0",
      href: "catalogo/index.html",
      match: function (p) {
        return p.indexOf("/catalogo/") !== -1;
      },
    },
    {
      id: "6",
      title: "Workshop e Quiz de Fixação",
      href: "workshops-e-treinamentos/workshop-otrs-ligero.html",
      match: function (p) {
        return p.endsWith("/workshops-e-treinamentos/workshop-otrs-ligero.html");
      },
    },
  ];

  const VALID_IDS = new Set(STAGES.map((s) => s.id));

  function sanitizeList(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = [];
    arr.forEach((v) => {
      const id = String(v);
      if (VALID_IDS.has(id) && seen.indexOf(id) === -1) {
        seen.push(id);
      }
    });
    return seen;
  }

  function loadProgress() {
    const merged = new Set();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        sanitizeList(JSON.parse(raw)).forEach((id) => merged.add(id));
      }
    } catch (_) {}

    try {
      if (typeof window.name === "string" && window.name.indexOf(NAME_PREFIX) === 0) {
        const rawName = window.name.slice(NAME_PREFIX.length);
        sanitizeList(JSON.parse(rawName)).forEach((id) => merged.add(id));
      }
    } catch (_) {}

    return Array.from(merged);
  }

  function saveProgress(list) {
    const clean = sanitizeList(list);
    const json = JSON.stringify(clean);
    try {
      localStorage.setItem(STORAGE_KEY, json);
    } catch (_) {}
    try {
      window.name = NAME_PREFIX + json;
    } catch (_) {}
    return clean;
  }

  function getRootPrefix() {
    const scriptEl = document.querySelector('script[src*="onboarding-track.js"]');
    if (scriptEl) {
      const src = scriptEl.getAttribute("src") || "";
      return src.replace(/assets\/javascripts\/onboarding-track\.js.*$/, "");
    }
    return "";
  }

  function initHomeTrack() {
    const checkboxes = Array.from(document.querySelectorAll(".track-step__check"));
    if (!checkboxes.length) return false;

    const dots = Array.from(document.querySelectorAll(".acad-dot[data-step-dot]"));
    const countEl = document.getElementById("track-count");
    const barEl = document.getElementById("track-bar-fill");
    const nextEl = document.getElementById("track-next-label");
    const nextLinkEl = document.getElementById("track-next-link");
    const resetBtn = document.getElementById("track-reset");

    let doneSet = new Set(loadProgress());
    saveProgress(Array.from(doneSet));

    function render() {
      const total = checkboxes.length;
      let done = 0;
      let nextStep = null;

      checkboxes.forEach((cb) => {
        const id = cb.dataset.stepId;
        const checked = doneSet.has(id);
        cb.checked = checked;
        const card = cb.closest(".acad-step");
        if (card) {
          card.classList.toggle("is-done", checked);
        }
        if (checked) {
          done += 1;
        } else if (!nextStep) {
          nextStep = {
            title: cb.dataset.stepTitle || "Etapa " + id,
            href: cb.dataset.stepHref || "guia-e-manual/trilha-onboarding.html",
          };
        }
      });

      dots.forEach((dot) => {
        const id = dot.dataset.stepDot;
        dot.classList.toggle("is-done", doneSet.has(id));
      });

      const pct = Math.round((done / total) * 100);
      if (countEl) countEl.textContent = done + " de " + total + " etapas concluídas";
      if (barEl) barEl.style.width = pct + "%";

      if (nextEl && nextLinkEl) {
        const labelSpan = nextLinkEl.querySelector("span") || nextLinkEl;
        if (nextStep) {
          nextEl.textContent = "Próxima etapa: " + nextStep.title;
          labelSpan.textContent = "Continuar trilha";
          nextLinkEl.setAttribute("href", nextStep.href);
        } else {
          nextEl.textContent = "Todas as etapas foram marcadas como concluídas.";
          labelSpan.textContent = "Fazer quiz final";
          nextLinkEl.setAttribute("href", "workshops-e-treinamentos/workshop-otrs-ligero.html");
        }
      }
    }

    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.stepId;
        if (cb.checked) doneSet.add(id);
        else doneSet.delete(id);
        saveProgress(Array.from(doneSet));
        render();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        doneSet = new Set();
        saveProgress([]);
        render();
      });
    }

    render();
    return true;
  }

  function initChecklistPage(pathname) {
    if (!pathname.endsWith("/guia-e-manual/trilha-onboarding.html")) return;
    const boxes = Array.from(document.querySelectorAll('.md-typeset .task-list-control input[type="checkbox"]'));
    if (!boxes.length) return;

    const doneSet = new Set(loadProgress());
    boxes.forEach((cb, index) => {
      const stage = STAGES[index];
      if (!stage) return;
      cb.disabled = false;
      cb.removeAttribute("disabled");
      cb.checked = doneSet.has(stage.id);
      cb.addEventListener("change", () => {
        if (cb.checked) doneSet.add(stage.id);
        else doneSet.delete(stage.id);
        saveProgress(Array.from(doneSet));
      });
    });
  }

  function initStageAutoComplete(pathname) {
    if (pathname.endsWith("/guia-e-manual/trilha-onboarding.html")) return;

    const stageIdx = STAGES.findIndex((s) => s.match(pathname));
    if (stageIdx === -1) return;

    const stage = STAGES[stageIdx];
    const nextStage = STAGES[stageIdx + 1] || null;
    const container = document.querySelector(".md-content__inner");
    if (!container || document.getElementById("acad-stage-bar")) return;

    const prefix = getRootPrefix();
    const nextHref = nextStage ? prefix + nextStage.href : prefix + "index.html";
    const homeHref = prefix + "index.html";

    const bar = document.createElement("section");
    bar.id = "acad-stage-bar";
    bar.className = "acad-stage-bar";
    bar.setAttribute("aria-label", "Conclusão da etapa de onboarding");
    bar.innerHTML =
      '<div class="acad-stage-bar__info">' +
      '  <div class="acad-stage-bar__meta">' +
      '    <span class="pop-code">Etapa ' + stage.id + ' de ' + STAGES.length + '</span>' +
      '    <span class="pop-badge" id="acad-stage-badge">Em leitura</span>' +
      "  </div>" +
      '  <h3 class="acad-stage-bar__title">' + stage.title + "</h3>" +
      '  <p class="acad-stage-bar__desc" id="acad-stage-desc">Role até o final para registrar esta etapa como concluída.</p>' +
      "</div>" +
      '<div class="acad-stage-bar__actions">' +
      '  <button type="button" class="pb-btn pb-btn--secondary" id="acad-stage-toggle">Marcar como concluída</button>' +
      '  <a class="pb-btn pb-btn--primary" href="' + nextHref + '">' +
      '    <span>' + (nextStage ? "Próxima: Etapa " + nextStage.id : "Voltar ao início") + "</span>" +
      '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
      "  </a>" +
      '  <a class="pb-btn pb-btn--ghost" href="' + homeHref + '">Ver progresso</a>' +
      "</div>";

    container.appendChild(bar);

    const badgeEl = document.getElementById("acad-stage-badge");
    const descEl = document.getElementById("acad-stage-desc");
    const toggleBtn = document.getElementById("acad-stage-toggle");
    let manuallyUnchecked = false;

    function updateUI(autoSaved) {
      const doneSet = new Set(loadProgress());
      const isDone = doneSet.has(stage.id);
      bar.classList.toggle("is-done", isDone);
      if (badgeEl) {
        badgeEl.className = "pop-badge " + (isDone ? "pop-badge--ok" : "pop-badge--info");
        badgeEl.textContent = isDone ? (autoSaved ? "Concluída automaticamente" : "Concluída") : "Em leitura";
      }
      if (descEl) {
        descEl.textContent = isDone
          ? "Progresso salvo neste navegador. Você já pode seguir para a próxima etapa."
          : "Ao chegar ao final da página, esta etapa é salva automaticamente na sua trilha.";
      }
      if (toggleBtn) {
        toggleBtn.textContent = isDone ? "Desmarcar conclusão" : "Marcar como concluída";
      }
    }

    function markComplete(autoSaved) {
      const doneSet = new Set(loadProgress());
      if (!doneSet.has(stage.id)) {
        doneSet.add(stage.id);
        saveProgress(Array.from(doneSet));
      }
      updateUI(autoSaved);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const doneSet = new Set(loadProgress());
        if (doneSet.has(stage.id)) {
          doneSet.delete(stage.id);
          manuallyUnchecked = true;
        } else {
          doneSet.add(stage.id);
          manuallyUnchecked = false;
        }
        saveProgress(Array.from(doneSet));
        updateUI(false);
      });
    }

    function checkReachedBottom() {
      if (manuallyUnchecked) return;
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 120) {
        markComplete(true);
      }
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !manuallyUnchecked) {
              markComplete(true);
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(bar);
    }

    window.addEventListener("scroll", checkReachedBottom, { passive: true });
    setTimeout(checkReachedBottom, 800);
    updateUI(false);
  }

  function initAll() {
    if (initHomeTrack()) return;
    const pathname = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    initChecklistPage(pathname);
    initStageAutoComplete(pathname);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
