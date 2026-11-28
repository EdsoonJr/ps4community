// =====================================================
// LÓGICA INTERATIVA DO HUB DE DESBLOQUEIO & GOLDHEN PS4
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  renderUnlockGuides();
  renderGoldhenGuides();
  renderOnlineGuides();
  renderProblemSolutions("all");
  renderHosts();
  renderFAQs();
  initSearch();
  initProblemFilters();
});

// 1. RENDERIZAR GUIA DE DESBLOQUEIO (NAVEGADOR)
function renderUnlockGuides() {
  const container = document.getElementById("unlockGuideContainer");
  if (!container) return;

  const unlockGuide = MAIN_GUIDES.find(g => g.category === "desbloqueio");
  if (!unlockGuide) return;

  container.innerHTML = `
    <article class="guide-card">
      <div class="guide-card-header">
        <div class="guide-card-title-wrap">
          <div class="guide-card-icon"><i class="${unlockGuide.icon}"></i></div>
          <div>
            <h3 class="guide-card-title">${unlockGuide.title}</h3>
            <p class="guide-card-subtitle">${unlockGuide.shortDesc}</p>
          </div>
        </div>

        <a href="${unlockGuide.tiktokVideoUrl}" target="_blank" class="btn-watch-tiktok" title="Assistir tutorial no TikTok">
          <i class="fa-brands fa-tiktok"></i>
          <span>Assistir Vídeo no TikTok</span>
        </a>
      </div>

      <!-- Passos Escritos -->
      <div class="steps-container">
        ${unlockGuide.writtenGuide.map(item => `
          <div class="step-row">
            <h4 class="step-name"><i class="fa-solid fa-chevron-right text-neon"></i> ${item.step}</h4>
            <p class="step-desc">${item.text}</p>
          </div>
        `).join("")}
      </div>

      <div class="guide-tip-box">
        <i class="fa-solid fa-lightbulb"></i>
        <span><strong>Dica importante:</strong> ${unlockGuide.importantTip}</span>
      </div>
    </article>
  `;
}

// 2. RENDERIZAR GUIA DO GOLDHEN
function renderGoldhenGuides() {
  const container = document.getElementById("goldhenGuideContainer");
  if (!container) return;

  const goldhenGuide = MAIN_GUIDES.find(g => g.category === "goldhen");
  if (!goldhenGuide) return;

  container.innerHTML = `
    <article class="guide-card">
      <div class="guide-card-header">
        <div class="guide-card-title-wrap">
          <div class="guide-card-icon" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24;"><i class="${goldhenGuide.icon}"></i></div>
          <div>
            <h3 class="guide-card-title">${goldhenGuide.title}</h3>
            <p class="guide-card-subtitle">${goldhenGuide.shortDesc}</p>
          </div>
        </div>

        <a href="${goldhenGuide.tiktokVideoUrl}" target="_blank" class="btn-watch-tiktok" title="Assistir passo a passo no TikTok">
          <i class="fa-brands fa-tiktok"></i>
          <span>Assistir Configuração no TikTok</span>
        </a>
      </div>

      <div class="steps-container">
        ${goldhenGuide.writtenGuide.map(item => `
          <div class="step-row" style="border-left-color: #f59e0b;">
            <h4 class="step-name" style="color: #fde68a;"><i class="fa-solid fa-sliders"></i> ${item.step}</h4>
            <p class="step-desc">${item.text}</p>
          </div>
        `).join("")}
      </div>

      <div class="guide-tip-box" style="background: rgba(0, 112, 209, 0.1); border-color: rgba(0, 210, 255, 0.3); color: #7dd3fc;">
        <i class="fa-solid fa-circle-info"></i>
        <span><strong>Dica Pro:</strong> ${goldhenGuide.importantTip}</span>
      </div>
    </article>
  `;
}

// 2.5 RENDERIZAR SEÇÃO DE JOGAR ONLINE (XEMOLINK & ELYSIUMNET)
function renderOnlineGuides() {
  const container = document.getElementById("onlineGuidesContainer");
  if (!container || typeof ONLINE_GUIDES === "undefined") return;

  container.innerHTML = `
    <!-- Texto Introdutório Explicativo -->
    <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: var(--radius-md); padding: 1.25rem 1.5rem; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem;">
      <div style="width: 44px; height: 44px; background: rgba(16, 185, 129, 0.2); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #34d399; font-size: 1.3rem; flex-shrink: 0;">
        <i class="fa-solid fa-shield-halved"></i>
      </div>
      <div>
        <h4 style="color: #fff; font-size: 1.05rem; font-family: var(--font-accent); font-weight: 700; margin-bottom: 0.2rem;">Como funciona o Multiplayer no PS4 Desbloqueado?</h4>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">
          Para jogar online sem passar pela PSN e sem risco de ban, usamos dois programas principais: o <strong>XeMoistiesGames (Xemolink)</strong> e o <strong>ElysiumNet</strong>. Eles simulam redes locais (LAN Play) via túnel seguro pela internet, permitindo entrar em partidas públicas e privadas com a comunidade!
        </p>
      </div>
    </div>

    <!-- Cards dos Tutoriais Online -->
    <div style="display: flex; flex-direction: column; gap: 2rem;">
      ${ONLINE_GUIDES.map(guide => `
        <article class="guide-card" style="border-color: rgba(16, 185, 129, 0.25);">
          <div class="guide-card-header">
            <div class="guide-card-title-wrap">
              <div class="guide-card-icon" style="background: rgba(16, 185, 129, 0.15); color: #34d399;">
                <i class="${guide.icon}"></i>
              </div>
              <div>
                <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.25rem;">
                  <span style="background: rgba(16, 185, 129, 0.2); color: #34d399; font-size: 0.72rem; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 50px; border: 1px solid rgba(16, 185, 129, 0.4);">
                    ${guide.badge}
                  </span>
                  <span style="color: var(--text-dim); font-size: 0.8rem;">Programa: ${guide.programName}</span>
                </div>
                <h3 class="guide-card-title">${guide.title}</h3>
                <p class="guide-card-subtitle">${guide.shortDesc}</p>
              </div>
            </div>

            <!-- Botões de Ação: Site Oficial e Vídeo TikTok -->
            <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
              <a href="${guide.officialUrl}" target="_blank" style="background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4); color: #34d399; text-decoration: none; padding: 0.65rem 1.15rem; border-radius: 50px; font-size: 0.85rem; font-weight: 700; display: inline-flex; align-items: center; gap: 0.5rem; transition: all 0.25s ease;">
                <i class="fa-solid fa-download"></i>
                <span>${guide.id === 'jogar-nuvem-psbox' ? 'Baixar no GitHub Releases' : 'Site Oficial (Baixar)'}</span>
              </a>

              ${guide.tiktokVideoUrl ? `
                <a href="${guide.tiktokVideoUrl}" target="_blank" class="btn-watch-tiktok" title="Assistir no TikTok">
                  <i class="fa-brands fa-tiktok"></i>
                  <span>Assistir Tutorial no TikTok</span>
                </a>
              ` : ''}
            </div>
          </div>

          <!-- Passos Escritos -->
          <div class="steps-container">
            ${guide.writtenGuide.map(item => `
              <div class="step-row" style="border-left-color: #10b981;">
                <h4 class="step-name" style="color: #a7f3d0;"><i class="fa-solid fa-chevron-right text-neon"></i> ${item.step}</h4>
                <p class="step-desc">${item.text}</p>
              </div>
            `).join("")}
          </div>

          <div class="guide-tip-box" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); color: #a7f3d0;">
            <i class="fa-solid fa-shield-heart"></i>
            <span><strong>Dica de Segurança:</strong> ${guide.importantTip}</span>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

// 3. RENDERIZAR CARDS DE PROBLEMAS COM CAPA DE VÍDEO TIKTOK
function renderProblemSolutions(filter = "all", searchQuery = "") {
  const grid = document.getElementById("problemsGrid");
  if (!grid) return;

  let filtered = PROBLEM_SOLUTIONS;

  if (filter !== "all") {
    filtered = filtered.filter(p => p.tags.some(tag => tag.toLowerCase().includes(filter.toLowerCase())));
  }

  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.problemSummary.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.solutionSteps.some(s => s.text.toLowerCase().includes(q) || s.step.toLowerCase().includes(q))
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: rgba(15, 23, 42, 0.6); border-radius: 14px; border: 1px dashed rgba(56, 117, 246, 0.3);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
        <h3 style="color: #fff; margin-bottom: 0.5rem;">Nenhum problema encontrado com esses termos</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Tente pesquisar por palavras como 'loja', 'NP', 'download', 'cadeado' ou 'memória'.</p>
      </div>
    `;
    return;
  }

  // Gera capas visuais dinâmicas gamer para cada vídeo
  grid.innerHTML = filtered.map(prob => {
    return `
      <article class="problem-card" id="card-${prob.id}">
        <!-- Capa Estilizada do Vídeo TikTok -->
        <div class="video-cover-box" onclick="window.open('${prob.tiktokVideoUrl}', '_blank')">
          <div class="video-cover-overlay">
            <div class="cover-badge-top">
              <i class="fa-brands fa-tiktok"></i>
              <span>VÍDEO NO TIKTOK</span>
            </div>

            <div class="cover-play-center" title="Assistir vídeo no TikTok">
              <i class="fa-solid fa-play"></i>
            </div>

            <div class="cover-bottom-bar">
              <span><i class="${prob.icon}"></i> ${prob.badge}</span>
              <span>Toque para assistir <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
            </div>
          </div>
        </div>

        <!-- Conteúdo do Card -->
        <div class="problem-card-body">
          <div class="problem-tags">
            ${prob.tags.map(t => `<span class="tag-item">${t}</span>`).join("")}
          </div>

          <h3 class="problem-title">${prob.title}</h3>
          <p class="problem-desc">${prob.problemSummary}</p>

          <!-- Botão para expandir a resolução por escrito -->
          <button class="solution-accordion-btn" onclick="toggleSolution('${prob.id}')">
            <span><i class="fa-solid fa-file-lines"></i> Ver Solução Passo a Passo</span>
            <i class="fa-solid fa-chevron-down" id="arrow-${prob.id}"></i>
          </button>

          <!-- Conteúdo Passo a Passo Escrito -->
          <div class="solution-accordion-content" id="sol-${prob.id}">
            ${prob.solutionSteps.map(st => `
              <div class="sol-step">
                <div class="sol-step-title">${st.step}</div>
                <div class="sol-step-text">${st.text}</div>
              </div>
            `).join("")}

            <a href="${prob.tiktokVideoUrl}" target="_blank" class="btn-open-tiktok-video">
              <i class="fa-brands fa-tiktok"></i>
              <span>Ver Demonstração Prática no TikTok</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// 4. TOGGLE DA SOLUÇÃO ESCRITA
function toggleSolution(id) {
  const content = document.getElementById(`sol-${id}`);
  const arrow = document.getElementById(`arrow-${id}`);
  const btn = arrow ? arrow.parentElement : null;

  if (content) {
    const isOpen = content.classList.contains("open");
    if (isOpen) {
      content.classList.remove("open");
      if (btn) btn.classList.remove("expanded");
    } else {
      content.classList.add("open");
      if (btn) btn.classList.add("expanded");
    }
  }
}

// 5. RENDERIZAR HOSTS RECOMENDADOS
function renderHosts() {
  const container = document.getElementById("hostsListContainer");
  if (!container) return;

  container.innerHTML = HOSTS_LIST.map(host => {
    const isFeatured = host.url.includes("ps4.dpdns.org") && !host.url.includes("/gh/");
    return `
      <div class="host-item-card ${isFeatured ? 'featured-host' : ''}">
        <div>
          <div class="host-top-status">
            <h3 class="host-name">${host.name}</h3>
            <span class="host-status-badge ${isFeatured ? 'featured-badge' : ''}"><i class="fa-solid fa-bolt"></i> ${host.status}</span>
          </div>
          <div class="host-url-preview">${host.url}</div>
          <p class="host-desc">${host.desc}</p>
        </div>

        <div class="host-buttons">
          <button class="btn-copy-host" onclick="copyHostUrl('${host.url}')" title="Copiar URL para o PS4">
            <i class="fa-regular fa-copy"></i>
            <span>Copiar Link</span>
          </button>
          <a href="${host.url}" target="_blank" class="btn-open-host" title="Testar no navegador">
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `;
  }).join("");
}

// 6. RENDERIZAR FAQ
function renderFAQs() {
  const container = document.getElementById("faqAccordion");
  if (!container) return;

  container.innerHTML = FREQUENT_FAQS.map((faq, index) => {
    return `
      <div class="faq-item" id="faq-item-${index}">
        <div class="faq-header" onclick="toggleFaq(${index})">
          <span class="faq-question">${faq.question}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </div>
        <div class="faq-body">
          <p>${faq.answer}</p>
        </div>
      </div>
    `;
  }).join("");
}

function toggleFaq(index) {
  const item = document.getElementById(`faq-item-${index}`);
  if (item) {
    item.classList.toggle("active");
  }
}

// 7. BUSCA GLOBAL EM TEMPO REAL
function initSearch() {
  const input = document.getElementById("globalSearch");
  const clearBtn = document.getElementById("btnClearSearch");

  if (!input) return;

  input.addEventListener("input", (e) => {
    const val = e.target.value;
    if (clearBtn) {
      clearBtn.style.display = val.length > 0 ? "block" : "none";
    }

    // Filtra cards de problemas
    renderProblemSolutions("all", val);

    // Se estiver pesquisando, rola suavemente até a seção de problemas se ela tiver resultados
    if (val.length > 2) {
      const probSection = document.getElementById("problemas");
      if (probSection) {
        probSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      clearBtn.style.display = "none";
      renderProblemSolutions("all");
    });
  }
}

// 8. FILTROS RÁPIDOS DA SEÇÃO DE PROBLEMAS
function initProblemFilters() {
  const pills = document.querySelectorAll(".p-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.getAttribute("data-filter");
      renderProblemSolutions(filter);
    });
  });
}

// 9. FUNÇÃO DE COPIAR URL DO HOST COM TOAST
function copyHostUrl(url) {
  navigator.clipboard.writeText(url).then(() => {
    showToast(`Link copiado: ${url}`);
  }).catch(() => {
    showToast(`Link: ${url}`);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toastMsg");
  if (!toast || !toastMsg) return;

  toastMsg.textContent = msg;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// Atribui ao escopo global para chamadas inline
window.toggleSolution = toggleSolution;
window.toggleFaq = toggleFaq;
window.copyHostUrl = copyHostUrl;
