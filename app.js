// =====================================================
// LÓGICA INTERATIVA DO HUB DE DESBLOQUEIO & GOLDHEN PS4
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  renderUnlockGuides();
  renderGoldhenGuides();
  renderOnlineGuides();
  renderDownloads("all");
  renderProblemSolutions("all");
  renderHosts();
  renderFAQs();
  initSearch();
  initProblemFilters();
  initDownloadFilters();
  initMobileMenu();
  initScrollSpy();
  initQuickBadgesScroll();
});

window.addEventListener("load", () => {
  initQuickBadgesScroll();
});

// Garante que a barra de atalhos rápidos inicie sempre no primeiro item (esquerda)
function initQuickBadgesScroll() {
  const quickBadges = document.querySelector(".quick-badges");
  if (quickBadges) {
    quickBadges.scrollLeft = 0;
  }
}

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

        <a href="${unlockGuide.tiktokVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn-watch-tiktok" title="Assistir tutorial no TikTok">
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

        <a href="${goldhenGuide.tiktokVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn-watch-tiktok" title="Assistir passo a passo no TikTok">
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

// 2.5 RENDERIZAR SEÇÃO DE JOGAR ONLINE (ESTILO CARDS COMPACTOS COM VÍDEO + SANFONA)
function renderOnlineGuides(searchQuery = "") {
  const container = document.getElementById("onlineGuidesContainer");
  if (!container || typeof ONLINE_GUIDES === "undefined") return;

  let filtered = ONLINE_GUIDES;
  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(g =>
      g.title.toLowerCase().includes(q) ||
      g.shortDesc.toLowerCase().includes(q) ||
      (g.tags && g.tags.some(t => t.toLowerCase().includes(q))) ||
      g.programName.toLowerCase().includes(q) ||
      g.writtenGuide.some(s => s.text.toLowerCase().includes(q) || s.step.toLowerCase().includes(q))
    );
  }

  container.innerHTML = `
    <!-- Texto Introdutório Explicativo Compacto -->
    <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: var(--radius-md); padding: 1.1rem 1.4rem; margin-bottom: 1.75rem; display: flex; align-items: center; gap: 1rem;">
      <div style="width: 42px; height: 42px; background: rgba(16, 185, 129, 0.2); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #34d399; font-size: 1.25rem; flex-shrink: 0;">
        <i class="fa-solid fa-shield-halved"></i>
      </div>
      <div>
        <h4 style="color: #fff; font-size: 1rem; font-family: var(--font-accent); font-weight: 700; margin-bottom: 0.15rem;">Como funciona o Multiplayer no PS4 Desbloqueado?</h4>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">
          Para jogar online sem risco de ban da PSN, usamos clientes de rede local simulada (LAN Play como <strong>Xemolink</strong> e <strong>ElysiumNet</strong>) ou streaming na nuvem (<strong>PSBox</strong>). Selecione abaixo o tutorial desejado para ver o vídeo e o passo a passo:
        </p>
      </div>
    </div>

    <!-- Grid de Cards Compactos Seguindo o Padrão de Resolução de Erros -->
    <div class="problems-grid online-grid">
      ${filtered.length === 0 ? `
        <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; background: rgba(15, 23, 42, 0.6); border-radius: 12px; border: 1px dashed rgba(16, 185, 129, 0.3);">
          <p style="color: var(--text-muted); font-size: 0.9rem; margin: 0;">Nenhum tutorial online encontrado para essa busca.</p>
        </div>
      ` : filtered.map(guide => `
        <article class="problem-card online-card" id="card-${guide.id}">
          <!-- Capa Estilizada de Vídeo / Tutorial -->
          <div class="video-cover-box" onclick="window.open('${guide.tiktokVideoUrl || guide.officialUrl}', '_blank', 'noopener,noreferrer')" title="${guide.tiktokVideoUrl ? 'Assistir tutorial no TikTok' : 'Acessar página oficial'}">
            <div class="cover-bg-art ${guide.coverClass || 'cover-art-default'}"></div>
            <div class="video-cover-overlay">
              <div class="cover-badge-top" style="border-color: rgba(16, 185, 129, 0.4);">
                <i class="${guide.tiktokVideoUrl ? 'fa-brands fa-tiktok' : 'fa-solid fa-gamepad'}" style="color: #34d399;"></i>
                <span>${guide.tiktokVideoUrl ? 'VÍDEO NO TIKTOK' : 'APP / OFICIAL'}</span>
              </div>

              <div class="cover-play-center" style="background: rgba(16, 185, 129, 0.9); box-shadow: 0 0 25px rgba(16, 185, 129, 0.7);">
                <i class="${guide.tiktokVideoUrl ? 'fa-solid fa-play' : 'fa-solid fa-arrow-up-right-from-square'}"></i>
              </div>

              <div class="cover-bottom-bar">
                <span><i class="${guide.icon}"></i> ${guide.badge}</span>
                <span>${guide.tiktokVideoUrl ? 'Toque para assistir' : 'Acessar site'} <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
              </div>
            </div>
          </div>

          <!-- Conteúdo do Card -->
          <div class="problem-card-body">
            <div class="problem-tags">
              ${(guide.tags || [guide.badge]).map(t => `<span class="tag-item" style="border-color: rgba(16, 185, 129, 0.3); color: #a7f3d0; background: rgba(16, 185, 129, 0.1);">${t}</span>`).join("")}
            </div>

            <h3 class="problem-title">${guide.title}</h3>
            <p class="problem-desc">${guide.shortDesc}</p>

            <!-- Botão Sanfona para Expandir Passo a Passo -->
            <button class="solution-accordion-btn" onclick="toggleSolution('${guide.id}')">
              <span><i class="fa-solid fa-file-lines"></i> Ver Tutorial Passo a Passo</span>
              <i class="fa-solid fa-chevron-down" id="arrow-${guide.id}"></i>
            </button>

            <!-- Conteúdo Oculto/Expansível -->
            <div class="solution-accordion-content" id="sol-${guide.id}">
              ${guide.writtenGuide.map(st => `
                <div class="sol-step" style="border-left-color: #10b981;">
                  <div class="sol-step-title" style="color: #a7f3d0;"><i class="fa-solid fa-chevron-right" style="font-size: 0.75rem; margin-right: 0.35rem; color: #34d399;"></i>${st.step}</div>
                  <div class="sol-step-text">${st.text}</div>
                </div>
              `).join("")}

              <div class="guide-tip-box" style="background: rgba(16, 185, 129, 0.1); border-color: rgba(16, 185, 129, 0.3); color: #a7f3d0; margin: 0.85rem 0 1rem; font-size: 0.82rem; padding: 0.65rem 0.85rem;">
                <i class="fa-solid fa-shield-heart" style="color: #34d399;"></i>
                <span><strong>Dica:</strong> ${guide.importantTip}</span>
              </div>

              <!-- Botões de Ação Direta -->
              <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                <a href="${guide.officialUrl}" target="_blank" rel="noopener noreferrer" style="flex: 1; min-width: 130px; background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4); color: #34d399; text-decoration: none; padding: 0.65rem; border-radius: 8px; font-size: 0.8rem; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; gap: 0.45rem; transition: all 0.2s ease;">
                  <i class="fa-solid fa-download"></i>
                  <span>${guide.id === 'jogar-nuvem-psbox' ? 'Baixar no GitHub' : 'Site Oficial'}</span>
                </a>

                ${guide.tiktokVideoUrl ? `
                  <a href="${guide.tiktokVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn-open-tiktok-video" style="flex: 1; min-width: 130px; margin-top: 0; padding: 0.65rem; font-size: 0.8rem;">
                    <i class="fa-brands fa-tiktok"></i>
                    <span>Ver no TikTok</span>
                  </a>
                ` : ''}
              </div>
            </div>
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
        <div class="video-cover-box" onclick="window.open('${prob.tiktokVideoUrl}', '_blank', 'noopener,noreferrer')">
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

            <a href="${prob.tiktokVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn-open-tiktok-video">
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
          <a href="${host.url}" target="_blank" rel="noopener noreferrer" class="btn-open-host" title="Testar no navegador">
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

    // Filtra cards de problemas e tutoriais online e downloads
    renderProblemSolutions("all", val);
    renderOnlineGuides(val);
    renderDownloads("all", val);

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
      renderOnlineGuides();
      renderDownloads("all");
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

// 8.5 RENDERIZAR MINICARDS DE DOWNLOADS (.PKG)
function renderDownloads(filter = "all", searchQuery = "") {
  const grid = document.getElementById("downloadsGrid");
  if (!grid || typeof DOWNLOADS_LIST === "undefined") return;

  let filtered = DOWNLOADS_LIST;

  if (filter !== "all") {
    filtered = filtered.filter(d => d.category.toLowerCase() === filter.toLowerCase());
  }

  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.desc.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      (d.filename && d.filename.toLowerCase().includes(q)) ||
      (d.links && d.links.some(l => l.label.toLowerCase().includes(q))) ||
      d.badge.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 2.5rem; background: rgba(15, 23, 42, 0.6); border-radius: 14px; border: 1px dashed rgba(168, 85, 247, 0.3);">
        <i class="fa-solid fa-box-open" style="font-size: 2.2rem; color: var(--text-dim); margin-bottom: 0.8rem;"></i>
        <h4 style="color: #fff; margin-bottom: 0.3rem;">Nenhum arquivo PKG encontrado</h4>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Tente buscar por outro termo ou limpe o campo de pesquisa.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <article class="download-mini-card ${item.isFeatured ? 'featured-download-card' : ''}" id="pkg-${item.id}">
      <div class="dl-card-top">
        <div class="dl-card-icon" style="color: ${item.glowColor || '#38bdf8'}; border-color: ${item.glowColor || '#38bdf8'}44; background: ${item.glowColor || '#38bdf8'}18;">
          <i class="${item.icon}"></i>
        </div>
        <span class="dl-category-badge" style="border-color: ${item.glowColor || '#38bdf8'}55; color: ${item.glowColor || '#38bdf8'}; background: ${item.glowColor || '#38bdf8'}12;">
          ${item.badge}
        </span>
      </div>

      <div class="dl-card-info">
        <h3 class="dl-card-title">${item.name}</h3>
        <p class="dl-card-desc">${item.desc}</p>

        ${item.importantNotice ? `
          <div class="dl-notice-box">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <span><strong>AVISO:</strong> ${item.importantNotice}</span>
          </div>
        ` : ''}

        ${item.filename ? `
          <div class="dl-filename" title="${item.filename}">
            <i class="fa-solid fa-file-zipper"></i>
            <span>${item.filename}</span>
          </div>
        ` : ''}
      </div>

      ${item.links && item.links.length > 0 ? `
        <!-- Multi Links para Jogos com Base + Update + Unlock -->
        <div class="dl-multi-links-list">
          ${item.links.map(link => `
            <div class="dl-link-item">
              <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn-multi-download">
                <div class="multi-link-left">
                  <i class="fa-solid fa-cloud-arrow-down"></i>
                  <span>${link.label}</span>
                </div>
                <span class="multi-link-badge">${link.badge}</span>
              </a>
              <button class="btn-copy-pkg" onclick="copyHostUrl('${link.url}')" title="Copiar Link">
                <i class="fa-solid fa-copy"></i>
              </button>
            </div>
          `).join("")}
        </div>
      ` : `
        <div class="dl-card-actions">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-download-pkg" style="--card-glow: ${item.glowColor || '#38bdf8'};">
            <i class="fa-solid fa-cloud-arrow-down"></i>
            <span>Baixar .PKG</span>
          </a>
          <button class="btn-copy-pkg" onclick="copyHostUrl('${item.url}')" title="Copiar Link de Download">
            <i class="fa-solid fa-copy"></i>
          </button>
        </div>
      `}
    </article>
  `).join("");
}

// 8.6 FILTROS RÁPIDOS DA SEÇÃO DE DOWNLOADS
function initDownloadFilters() {
  const pills = document.querySelectorAll(".d-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const filter = pill.getAttribute("data-filter");
      renderDownloads(filter);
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

// 10. CONTROLE DO MENU MOBILE (DRAWER)
function initMobileMenu() {
  const menuBtn = document.getElementById("btnToggleMobileMenu");
  const closeBtn = document.getElementById("btnCloseNavMobile");
  const navMenu = document.getElementById("navMenu");
  const backdrop = document.getElementById("navBackdrop");
  const navLinks = document.querySelectorAll(".nav-menu .nav-item");

  function openMenu() {
    if (navMenu) navMenu.classList.add("mobile-open");
    if (backdrop) backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    if (navMenu) navMenu.classList.remove("mobile-open");
    if (backdrop) backdrop.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (menuBtn) menuBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu && navMenu.classList.contains("mobile-open")) {
      closeMenu();
    }
  });
}

// 11. SCROLL SPY PARA MARCAR SEÇÃO ATIVA
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-menu .nav-item");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 140;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    if (current) {
      navLinks.forEach(link => {
        if (link.getAttribute("href") === `#${current}`) {
          navLinks.forEach(l => l.classList.remove("active"));
          link.classList.add("active");
        }
      });
    }
  });
}

// Atribui ao escopo global para chamadas inline
window.toggleSolution = toggleSolution;
window.toggleFaq = toggleFaq;
window.copyHostUrl = copyHostUrl;
