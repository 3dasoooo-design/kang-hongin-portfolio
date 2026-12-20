(function () {
  'use strict';

  const PROJECTS = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];

  /**
   * HTML 이스케이프 유틸리티
   */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * 'IMAGES COMING SOON' 그리드 박스 HTML 반환
   */
  function buildComingSoonBox(subText) {
    const note = subText ? `<span class="coming-soon-sub">${escapeHtml(subText)}</span>` : '';
    return `
      <div class="coming-soon-box" role="img" aria-label="Images Coming Soon">
        <span class="coming-soon-label">IMAGES COMING SOON</span>
        ${note}
      </div>
    `;
  }

  /**
   * 미디어 프레임 HTML 생성 (경로가 비어 있으면 Coming Soon 박스)
   */
  function buildMediaFrame(src, alt, frameModifier, subText) {
    const frameClass = frameModifier ? `media-frame ${frameModifier}` : 'media-frame';
    const cleanSrc = typeof src === 'string' ? src.trim() : '';

    if (!cleanSrc) {
      return `<div class="${frameClass}">${buildComingSoonBox(subText)}</div>`;
    }

    return `
      <div class="${frameClass}">
        <img
          src="${escapeHtml(cleanSrc)}"
          alt="${escapeHtml(alt)}"
          loading="lazy"
          data-fallback-text="${escapeHtml(subText || '')}"
        />
      </div>
    `;
  }

  /**
   * 이미지 로드 실패 시 자동으로 'IMAGES COMING SOON' 그리드 박스로 대체
   */
  function attachImageFallbacks(container) {
    if (!container) return;
    const images = container.querySelectorAll('img[data-fallback-text]');
    images.forEach(function (img) {
      img.addEventListener('error', function () {
        const frame = img.closest('.media-frame');
        if (!frame) return;
        const subText = img.getAttribute('data-fallback-text') || '';
        frame.innerHTML = buildComingSoonBox(subText);
      });
    });
  }

  /**
   * 프로젝트 카드 마크업 생성
   */
  function buildProjectCard(project) {
    const subLabel = `NO. ${project.number || '00'} · ${project.year} · ${project.category}`;
    const mediaHtml = buildMediaFrame(
      project.thumbnail,
      `${project.titleEn} — ${project.titleKo}`,
      '',
      subLabel
    );

    return `
      <a class="project-card" href="project.html?id=${encodeURIComponent(project.id)}">
        ${mediaHtml}
        <div class="project-card-body">
          <div class="project-meta-row">
            <span>NO. ${escapeHtml(project.number || '00')} / ${escapeHtml(project.year)}</span>
            <span class="project-category-tag">${escapeHtml(project.category)}</span>
          </div>
          <div>
            <h3 class="project-title-en">${escapeHtml(project.titleEn)}</h3>
            <p class="project-title-ko">${escapeHtml(project.titleKo)}</p>
          </div>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
        </div>
        <div class="project-card-footer">
          <span>${escapeHtml(project.designer || 'STUDIO ARCHIVE')}</span>
          <span>VIEW PROJECT →</span>
        </div>
      </a>
    `;
  }

  /**
   * 공통 헤더 내비게이션 & 상단 이동 버튼 초기화
   */
  function initCommonUI() {
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
      navToggle.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.textContent = isOpen ? 'CLOSE' : 'MENU';
      });
    }

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /**
   * index.html 초기화
   */
  function initHomePage() {
    const featuredGrid = document.getElementById('featured-projects-grid');
    if (!featuredGrid) return;

    const featuredProjects = PROJECTS.filter(function (item) {
      return item.featured;
    }).slice(0, 4);

    const listToRender = featuredProjects.length > 0 ? featuredProjects : PROJECTS.slice(0, 4);
    featuredGrid.innerHTML = listToRender.map(buildProjectCard).join('');
    attachImageFallbacks(featuredGrid);

    // 히어로 대표 비주얼 슬롯 바인딩
    const heroVisual = document.getElementById('hero-visual-slot');
    if (heroVisual && listToRender.length > 0) {
      const leadProject = listToRender[0];
      heroVisual.innerHTML = buildMediaFrame(
        leadProject.thumbnail,
        leadProject.titleEn,
        'media-frame--hero',
        `ARCHIVE FEATURE · ${leadProject.year} · ${leadProject.titleEn}`
      );
      attachImageFallbacks(heroVisual);
    }

    // 통계 수치 반영
    const totalStat = document.getElementById('stat-total-works');
    if (totalStat) {
      totalStat.textContent = String(PROJECTS.length).padStart(2, '0');
    }
  }

  /**
   * projects.html 초기화 (카테고리 필터링)
   */
  function initProjectsPage() {
    const gridEl = document.getElementById('projects-grid');
    const countEl = document.getElementById('projects-count');
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    if (!gridEl) return;

    const params = new URLSearchParams(window.location.search);
    const initialCategory = (params.get('category') || 'ALL').toUpperCase();
    const validCategories = ['ALL', 'SPATIAL', 'EXHIBITION', 'FURNITURE'];
    let activeFilter = validCategories.indexOf(initialCategory) !== -1 ? initialCategory : 'ALL';

    function renderList(category) {
      const filtered =
        category === 'ALL'
          ? PROJECTS
          : PROJECTS.filter(function (item) {
            return String(item.category).toUpperCase() === category;
          });

      filterButtons.forEach(function (btn) {
        const isMatch = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-pressed', String(isMatch));
      });

      if (countEl) {
        const shown = String(filtered.length).padStart(2, '0');
        const total = String(PROJECTS.length).padStart(2, '0');
        countEl.textContent = `SHOWING ${shown} / ${total} WORKS`;
      }

      if (filtered.length === 0) {
        gridEl.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <p class="meta-label">NO PROJECTS IN THIS CATEGORY</p>
            <p style="margin-top: 8px;">선택한 카테고리에 등록된 작품이 아직 없습니다.</p>
          </div>
        `;
        return;
      }

      gridEl.innerHTML = filtered.map(buildProjectCard).join('');
      attachImageFallbacks(gridEl);
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-filter') || 'ALL';
        renderList(activeFilter);
      });
    });

    renderList(activeFilter);
  }

  /**
   * project.html 초기화 (상세 페이지 동적 바인딩)
   */
  function initProjectDetailPage() {
    const detailRoot = document.getElementById('project-detail-root');
    if (!detailRoot) return;

    if (PROJECTS.length === 0) {
      detailRoot.innerHTML = `
        <div class="container section">
          <div class="empty-state">
            <p class="meta-label">ARCHIVE EMPTY</p>
            <p style="margin-top: 10px;">등록된 프로젝트 데이터가 없습니다.</p>
          </div>
        </div>
      `;
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('id');
    const currentIndex = requestedId
      ? PROJECTS.findIndex(function (p) {
        return p.id === requestedId;
      })
      : 0;

    if (currentIndex === -1) {
      detailRoot.innerHTML = `
        <div class="container section">
          <a class="back-link" href="projects.html">← ALL PROJECTS</a>
          <div class="empty-state">
            <p class="meta-label">404 — PROJECT NOT FOUND</p>
            <h1 class="detail-title-en" style="margin-top: 12px;">UNKNOWN PROJECT</h1>
            <p style="margin-top: 12px; color: var(--color-text-muted);">요청하신 프로젝트 ID를 찾을 수 없습니다.</p>
            <a class="btn btn-primary" href="projects.html" style="margin-top: 24px;">RETURN TO ARCHIVE</a>
          </div>
        </div>
      `;
      return;
    }

    const project = PROJECTS[currentIndex];
    const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

    document.title = `${project.titleEn} | DEPT. OF INTERIOR ARCHITECTURE`;

    const metaEl = document.getElementById('detail-meta');
    if (metaEl) {
      const catKo = project.categoryKo ? ` (${project.categoryKo})` : '';
      metaEl.innerHTML = `
        <span class="meta-label">NO. ${escapeHtml(project.number || '00')}</span>
        <span class="meta-label">/</span>
        <span class="meta-label">${escapeHtml(project.year)}</span>
        <span class="project-category-tag font-mono" style="font-size: 0.75rem;">${escapeHtml(project.category + catKo)}</span>
      `;
    }

    const titleEnEl = document.getElementById('detail-title-en');
    const titleKoEl = document.getElementById('detail-title-ko');
    if (titleEnEl) titleEnEl.textContent = project.titleEn;
    if (titleKoEl) titleKoEl.textContent = project.titleKo;

    const heroVisualEl = document.getElementById('detail-hero-visual');
    if (heroVisualEl) {
      heroVisualEl.innerHTML = buildMediaFrame(
        project.thumbnail,
        `${project.titleEn} Key Visual`,
        'media-frame--wide',
        `KEY VISUAL · NO. ${project.number || '00'} · ${project.titleEn}`
      );
      attachImageFallbacks(heroVisualEl);
    }

    const specsEl = document.getElementById('detail-specs');
    if (specsEl) {
      const specItems = [
        ['DESIGNER', project.designer || '-'],
        ['YEAR', project.year || '-'],
        ['CATEGORY', project.categoryKo ? `${project.category} / ${project.categoryKo}` : project.category],
        ['LOCATION', project.location || '-'],
        ['SCALE / AREA', project.area || '-'],
        ['MATERIALS', project.materials || '-']
      ];

      specsEl.innerHTML = specItems
        .map(function (row) {
          return `
            <div class="spec-row">
              <div class="spec-key">${escapeHtml(row[0])}</div>
              <div class="spec-value">${escapeHtml(row[1])}</div>
            </div>
          `;
        })
        .join('');
    }

    const summaryEl = document.getElementById('detail-summary');
    const descEl = document.getElementById('detail-description');
    if (summaryEl) summaryEl.textContent = project.summary || '';
    if (descEl) descEl.textContent = project.description || '';

    // 갤러리 렌더링 (비어 있으면 IMAGES COMING SOON 그리드 박스 2슬롯 또는 풀박스 표시)
    const galleryEl = document.getElementById('detail-gallery');
    if (galleryEl) {
      const galleryItems = Array.isArray(project.gallery) ? project.gallery : [];

      if (galleryItems.length === 0) {
        galleryEl.innerHTML = `
          <div class="gallery-grid">
            <figure class="gallery-item">
              ${buildMediaFrame('', '', '', `GALLERY 01 · ${project.titleEn}`)}
              <figcaption>FIG. 01 — PLAN / SECTION DRAWING (PENDING)</figcaption>
            </figure>
            <figure class="gallery-item">
              ${buildMediaFrame('', '', '', `GALLERY 02 · ${project.titleEn}`)}
              <figcaption>FIG. 02 — INTERIOR PERSPECTIVE / MODEL (PENDING)</figcaption>
            </figure>
          </div>
        `;
      } else {
        galleryEl.innerHTML = `
          <div class="gallery-grid">
            ${galleryItems
            .map(function (item, idx) {
              const src = typeof item === 'string' ? item : item.src;
              const caption =
                typeof item === 'object' && item.caption
                  ? item.caption
                  : `FIG. ${String(idx + 1).padStart(2, '0')} — ${project.titleEn}`;
              return `
                  <figure class="gallery-item">
                    ${buildMediaFrame(src, caption, '', `GALLERY ${String(idx + 1).padStart(2, '0')}`)}
                    <figcaption>${escapeHtml(caption)}</figcaption>
                  </figure>
                `;
            })
            .join('')}
          </div>
        `;
        attachImageFallbacks(galleryEl);
      }
    }

    // 이전 / 다음 프로젝트 링크
    const prevEl = document.getElementById('detail-prev');
    const nextEl = document.getElementById('detail-next');
    if (prevEl) {
      prevEl.href = `project.html?id=${encodeURIComponent(prevProject.id)}`;
      const prevTitle = prevEl.querySelector('.detail-nav-title');
      if (prevTitle) prevTitle.textContent = prevProject.titleEn;
    }
    if (nextEl) {
      nextEl.href = `project.html?id=${encodeURIComponent(nextProject.id)}`;
      const nextTitle = nextEl.querySelector('.detail-nav-title');
      if (nextTitle) nextTitle.textContent = nextProject.titleEn;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initCommonUI();
    initHomePage();
    initProjectsPage();
    initProjectDetailPage();
  });
})();
