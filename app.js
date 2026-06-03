/**
 * Sinha's btechguide.in - Core Application Script
 * Handles: SPA Routing, College Filtering/Sorting, Comparison Logic,
 * Search Autocomplete, Modal tabs, Form Validation, FAQ Accordion, and Theme Toggle.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check if collegeData is successfully loaded
  if (typeof collegeData === 'undefined') {
    console.error('Error: College dataset (data.js) not loaded.');
    return;
  }

  // --- BRANCH EXPANSION LOGIC ---
  // Dynamically populate branch details (CSE, AIML, ECE, ME, CE) for all colleges
  collegeData.colleges.forEach(col => {
    col.minFee = Math.round(col.fees * 0.9);
    col.maxFee = Math.round(col.fees * 1.15);
    
    const isPremium = col.type === 'IIT' || col.type === 'IIIT' || col.id === 'bits-pilani' || col.id === 'rvce-bangalore';
    col.overallPlacementRate = isPremium ? 96 : 85;

    col.branches = {
      cse: {
        fees: Math.round(col.fees * 1.1),
        averagePackage: parseFloat((col.averagePackage * 1.3).toFixed(1)),
        highestPackage: col.highestPackage,
        placementRate: isPremium ? 99 : 94
      },
      aiml: {
        fees: Math.round(col.fees * 1.15),
        averagePackage: parseFloat((col.averagePackage * 1.25).toFixed(1)),
        highestPackage: parseFloat((col.highestPackage * 0.9).toFixed(1)),
        placementRate: isPremium ? 98 : 92
      },
      ece: {
        fees: col.fees,
        averagePackage: parseFloat((col.averagePackage * 1.0).toFixed(1)),
        highestPackage: parseFloat((col.highestPackage * 0.7).toFixed(1)),
        placementRate: isPremium ? 95 : 86
      },
      me: {
        fees: Math.round(col.fees * 0.9),
        averagePackage: parseFloat((col.averagePackage * 0.7).toFixed(1)),
        highestPackage: parseFloat((col.highestPackage * 0.4).toFixed(1)),
        placementRate: isPremium ? 88 : 75
      },
      ce: {
        fees: Math.round(col.fees * 0.9),
        averagePackage: parseFloat((col.averagePackage * 0.6).toFixed(1)),
        highestPackage: parseFloat((col.highestPackage * 0.35).toFixed(1)),
        placementRate: isPremium ? 82 : 68
      }
    };
  });

  // --- STATE MANAGEMENT ---
  const state = {
    currentTheme: localStorage.getItem('theme') || 'light',
    compareList: JSON.parse(localStorage.getItem('compareColleges')) || [], // holds college IDs
    filters: {
      search: '',
      state: 'all',
      type: 'all',
      maxFee: 'all',
      sortBy: 'nirf'
    }
  };

  // Initialize Lucide Icons
  lucide.createIcons();

  // --- SELECTORS ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  const header = document.getElementById('site-header');
  
  // Navigation Links
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.spa-section');

  // Search
  const heroSearchInput = document.getElementById('hero-search');
  const searchResultsMenu = document.getElementById('search-results-menu');
  const searchActionBtn = document.getElementById('search-action-btn');
  const quickTags = document.querySelectorAll('.quick-tag');

  // College Directory
  const collegeSearchInput = document.getElementById('college-search-input');
  const collegeStateSelect = document.getElementById('college-state-select');
  const collegeTypeSelect = document.getElementById('college-type-select');
  const collegeFeeSelect = document.getElementById('college-fee-select');
  const collegeSortSelect = document.getElementById('college-sort-select');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const topCollegesList = document.getElementById('top-colleges-list');
  const averageCollegesList = document.getElementById('average-colleges-list');
  const topCollegesCount = document.getElementById('top-colleges-count');
  const averageCollegesCount = document.getElementById('average-colleges-count');
  const collegeResultsCount = document.getElementById('college-results-count');

  // Slide-Up Compare Drawer
  const compareDrawer = document.getElementById('comparison-slide-drawer');
  const compareBadgeCount = document.getElementById('compare-badge-count');
  const compareDrawerNames = document.getElementById('compare-drawer-names');
  const drawerClearBtn = document.getElementById('drawer-clear-btn');

  // Compare Dashboard Page
  const compareEmptyView = document.getElementById('compare-empty-view');
  const compareTableView = document.getElementById('compare-table-view');
  const collegesComparisonMatrix = document.getElementById('colleges-comparison-matrix');
  const clearCompareBtn = document.getElementById('clear-compare-btn');
  const compareBranchSelect = document.getElementById('compare-branch-select');

  // Reviews Page
  const reviewCollegeFilter = document.getElementById('review-college-filter');
  const reviewsFeedContainer = document.getElementById('reviews-feed-container');

  // Exams Page
  const examsCardsContainer = document.getElementById('exams-cards-container');
  const miniExamsContainer = document.getElementById('mini-exams-container');

  // FAQ
  const faqAccordionContainer = document.getElementById('faq-accordion-container');

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  const contactSuccessBox = document.getElementById('contact-success-box');
  const resetFormSuccessBtn = document.getElementById('reset-form-success-btn');

  // Modal
  const detailModal = document.getElementById('college-detail-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalTabs = document.querySelectorAll('.modal-tab');
  const modalTabPanes = document.querySelectorAll('.modal-tab-pane');

  // --- INITIALIZATION ---
  initApp();

  function initApp() {
    // Set active theme
    document.documentElement.setAttribute('data-theme', state.currentTheme);
    updateThemeToggleIcons();

    // Setup Event Listeners
    setupEventListeners();

    // Trigger router manually for first load
    handleRouting();

    // Render basic pages/lists
    renderMiniExams();
    renderExamsList();
    renderReviewsFeed();
    populateReviewDropdown();
    renderFaqAccordion();
    updateCompareState();
  }

  // --- THEME & NAV CONTROLLER ---
  function setupEventListeners() {
    // Theme toggle
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Mobile menu toggle
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    });

    // Close mobile menu when nav link is clicked
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      });
    });

    // Scroll effect for header
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Routing listener
    window.addEventListener('hashchange', handleRouting);

    // Hero search events
    heroSearchInput.addEventListener('input', handleHeroSearch);
    document.addEventListener('click', (e) => {
      if (!heroSearchInput.contains(e.target) && !searchResultsMenu.contains(e.target)) {
        searchResultsMenu.style.display = 'none';
      }
    });
    searchActionBtn.addEventListener('click', executeHeroSearch);
    heroSearchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') executeHeroSearch();
    });

    // Quick tag search triggers
    quickTags.forEach(tag => {
      tag.addEventListener('click', () => {
        const query = tag.getAttribute('data-tag');
        triggerTagSearch(query);
      });
    });

    // Filters event listeners
    collegeSearchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value.toLowerCase();
      renderCollegesList();
    });
    collegeStateSelect.addEventListener('change', (e) => {
      state.filters.state = e.target.value;
      renderCollegesList();
    });
    collegeTypeSelect.addEventListener('change', (e) => {
      state.filters.type = e.target.value;
      renderCollegesList();
    });
    collegeFeeSelect.addEventListener('change', (e) => {
      state.filters.maxFee = e.target.value;
      renderCollegesList();
    });
    collegeSortSelect.addEventListener('change', (e) => {
      state.filters.sortBy = e.target.value;
      renderCollegesList();
    });
    resetFiltersBtn.addEventListener('click', () => {
      collegeSearchInput.value = '';
      collegeStateSelect.value = 'all';
      collegeTypeSelect.value = 'all';
      collegeFeeSelect.value = 'all';
      collegeSortSelect.value = 'nirf';
      
      state.filters = { search: '', state: 'all', type: 'all', maxFee: 'all', sortBy: 'nirf' };
      renderCollegesList();
    });

    // Compare Drawer actions
    drawerClearBtn.addEventListener('click', clearCompareSelection);
    clearCompareBtn.addEventListener('click', clearCompareSelection);
    
    // Compare matrix branch selector
    compareBranchSelect.addEventListener('change', () => {
      renderComparisonMatrix();
    });

    // Review Page actions
    reviewCollegeFilter.addEventListener('change', (e) => {
      renderReviewsFeed(e.target.value);
    });

    // Contact form validation & submit
    contactForm.addEventListener('submit', handleFormSubmit);
    resetFormSuccessBtn.addEventListener('click', () => {
      contactSuccessBox.style.display = 'none';
      contactForm.style.display = 'block';
    });

    // Modal tabs listeners
    modalTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        modalTabs.forEach(t => t.classList.remove('active'));
        modalTabPanes.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const activePaneId = tab.getAttribute('data-tab');
        document.getElementById(activePaneId).classList.add('active');
      });
    });

    // Close modal
    closeModalBtn.addEventListener('click', () => {
      detailModal.style.display = 'none';
      document.body.style.overflow = '';
    });
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) {
        detailModal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }

  function toggleTheme() {
    state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.currentTheme);
    localStorage.setItem('theme', state.currentTheme);
    updateThemeToggleIcons();
  }

  function updateThemeToggleIcons() {
    // Icons toggled automatically via CSS selectors
  }

  // --- SPA ROUTER ---
  function handleRouting() {
    const hash = window.location.hash || '#home';
    let targetSectionId = 'section-home';

    if (hash.startsWith('#colleges')) {
      targetSectionId = 'section-colleges';
      renderCollegesList();
    } else if (hash.startsWith('#compare')) {
      targetSectionId = 'section-compare';
      renderComparisonMatrix();
    } else if (hash.startsWith('#reviews')) {
      targetSectionId = 'section-reviews';
    } else if (hash.startsWith('#exams')) {
      targetSectionId = 'section-exams';
    } else if (hash.startsWith('#about')) {
      targetSectionId = 'section-about';
    } else if (hash.startsWith('#contact')) {
      targetSectionId = 'section-contact';
    }

    // Toggle active section
    sections.forEach(sec => {
      sec.classList.remove('active');
      if (sec.id === targetSectionId) {
        sec.classList.add('active');
      }
    });

    // Toggle active nav link
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === hash || (hash === '#home' && link.getAttribute('href') === '#home')) {
        link.classList.add('active');
      }
    });

    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // Close mobile nav drawer if open
    navLinks.classList.remove('active');
  }

  // --- HERO SEARCH DYNAMICS ---
  function handleHeroSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      searchResultsMenu.style.display = 'none';
      return;
    }

    let matches = [];

    // Search Colleges
    collegeData.colleges.forEach(col => {
      if (col.name.toLowerCase().includes(query) || col.location.toLowerCase().includes(query) || col.type.toLowerCase().includes(query)) {
        matches.push({
          id: col.id,
          name: col.name,
          type: 'college',
          label: 'College Review & Details',
          icon: 'graduation-cap'
        });
      }
    });

    // Search Exams
    collegeData.exams.forEach(ex => {
      if (ex.name.toLowerCase().includes(query) || ex.fullName.toLowerCase().includes(query)) {
        matches.push({
          id: ex.id,
          name: `${ex.name} - ${ex.fullName}`,
          type: 'exam',
          label: 'Entrance Exam Guide',
          icon: 'file-text'
        });
      }
    });

    if (matches.length === 0) {
      searchResultsMenu.innerHTML = `
        <div class="suggestion-item">
          <i data-lucide="help-circle"></i>
          <div class="suggestion-info">
            <span class="suggestion-name">No matches found</span>
            <span class="suggestion-type">Try checking other keywords</span>
          </div>
        </div>
      `;
      lucide.createIcons();
      searchResultsMenu.style.display = 'block';
      return;
    }

    // Render suggestions (limit to max 5 matches)
    searchResultsMenu.innerHTML = matches.slice(0, 5).map(item => `
      <div class="suggestion-item" data-id="${item.id}" data-type="${item.type}">
        <i data-lucide="${item.icon}"></i>
        <div class="suggestion-info">
          <span class="suggestion-name">${item.name}</span>
          <span class="suggestion-type">${item.label}</span>
        </div>
      </div>
    `).join('');

    lucide.createIcons();
    searchResultsMenu.style.display = 'block';

    // Hook click event to suggestion items
    searchResultsMenu.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.getAttribute('data-id');
        const type = item.getAttribute('data-type');
        searchResultsMenu.style.display = 'none';
        heroSearchInput.value = '';

        if (type === 'college') {
          openCollegeModal(id);
        } else if (type === 'exam') {
          window.location.hash = `#exams`;
          setTimeout(() => {
            const el = document.getElementById(`exam-card-${id}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 300);
        }
      });
    });
  }

  function executeHeroSearch() {
    const query = heroSearchInput.value.trim();
    if (!query) return;

    searchResultsMenu.style.display = 'none';
    heroSearchInput.value = '';

    // Direct routing to colleges list with pre-filled search
    state.filters.search = query.toLowerCase();
    collegeSearchInput.value = query;
    window.location.hash = '#colleges';
    renderCollegesList();
  }

  function triggerTagSearch(tag) {
    if (tag === 'IIT' || tag === 'NIT') {
      state.filters.type = tag;
      collegeTypeSelect.value = tag;
    } else if (tag === 'low-fee') {
      state.filters.maxFee = '150000';
      collegeFeeSelect.value = '150000';
    } else if (tag === 'high-placement') {
      state.filters.sortBy = 'placement-desc';
      collegeSortSelect.value = 'placement-desc';
    } else if (tag === 'bits-pilani') {
      state.filters.search = 'bits pilani';
      collegeSearchInput.value = 'bits pilani';
    }

    window.location.hash = '#colleges';
    renderCollegesList();
  }

  // --- COLLEGES DIRECTORY RENDERER ---
  function renderCollegesList() {
    let list = [...collegeData.colleges];

    // Filter by text search
    if (state.filters.search) {
      const q = state.filters.search;
      list = list.filter(c => c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q));
    }

    // Filter by State
    if (state.filters.state !== 'all') {
      const selectedState = state.filters.state.toLowerCase();
      list = list.filter(c => c.location.toLowerCase().includes(selectedState));
    }

    // Filter by type
    if (state.filters.type !== 'all') {
      list = list.filter(c => c.type === state.filters.type);
    }

    // Filter by fee cap
    if (state.filters.maxFee !== 'all') {
      const feeCap = parseInt(state.filters.maxFee, 10);
      list = list.filter(c => c.fees <= feeCap);
    }

    // Sorting
    if (state.filters.sortBy === 'nirf') {
      list.sort((a, b) => a.nirfRank - b.nirfRank);
    } else if (state.filters.sortBy === 'placement-desc') {
      list.sort((a, b) => b.averagePackage - a.averagePackage);
    } else if (state.filters.sortBy === 'fee-asc') {
      list.sort((a, b) => a.fees - b.fees);
    } else if (state.filters.sortBy === 'highest-package-desc') {
      list.sort((a, b) => b.highestPackage - a.highestPackage);
    }

    // Update results count label
    collegeResultsCount.textContent = `Showing ${list.length} B.Tech College${list.length !== 1 ? 's' : ''}`;

    const topList = list.filter(c => c.tier === 'top');
    const averageList = list.filter(c => c.tier === 'average');

    topCollegesCount.textContent = `${topList.length} College${topList.length !== 1 ? 's' : ''}`;
    averageCollegesCount.textContent = `${averageList.length} College${averageList.length !== 1 ? 's' : ''}`;

    // Render Top List
    if (topList.length === 0) {
      topCollegesList.innerHTML = `
        <div class="empty-column-state">
          <i data-lucide="alert-circle"></i>
          <p>No top colleges match your filters.</p>
        </div>
      `;
    } else {
      topCollegesList.innerHTML = topList.map(c => renderCollegeCardHtml(c)).join('');
    }

    // Render Average List
    if (averageList.length === 0) {
      averageCollegesList.innerHTML = `
        <div class="empty-column-state">
          <i data-lucide="alert-circle"></i>
          <p>No average colleges match your filters.</p>
        </div>
      `;
    } else {
      averageCollegesList.innerHTML = averageList.map(c => renderCollegeCardHtml(c)).join('');
    }

    lucide.createIcons();

    // Hook checkboxes and details buttons for both columns
    [topCollegesList, averageCollegesList].forEach(container => {
      container.querySelectorAll('.compare-checkbox').forEach(cb => {
        cb.addEventListener('change', handleCompareCheckboxChange);
      });
      container.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          openCollegeModal(btn.getAttribute('data-id'));
        });
      });
    });
  }

  function renderCollegeCardHtml(c) {
    const isChecked = state.compareList.includes(c.id) ? 'checked' : '';
    return `
      <article class="college-card" id="college-card-${c.id}">
        <span class="rank-badge">NIRF Rank #${c.nirfRank}</span>
        <span class="type-badge">${c.type}</span>
        
        <div class="college-card-body">
          <h3>${c.shortName}</h3>
          <p class="college-location"><i data-lucide="map-pin"></i> ${c.location}</p>
          
          <div class="college-stats-grid">
            <div class="card-stat">
              <span class="label">Course Fees</span>
              <span class="value">₹${(c.fees / 100000).toFixed(2)} Lakh / yr</span>
            </div>
            <div class="card-stat">
              <span class="label">Avg Package</span>
              <span class="value highlight">${c.averagePackage} LPA</span>
            </div>
          </div>

          <div class="card-specs-preview">
            <h4 class="card-specs-title">Campus highlights</h4>
            <div class="card-specs-list">
              ${c.keySpecs.slice(0, 3).map(spec => `<span class="spec-pill-mini">${spec}</span>`).join('')}
            </div>
          </div>

          <div class="college-card-actions">
            <label class="checkbox-compare-label">
              <input type="checkbox" class="compare-checkbox" data-id="${c.id}" ${isChecked}>
              <span>Add to Compare</span>
            </label>
            <button class="card-action-btn view-details-btn" data-id="${c.id}">
              Details <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // --- COMPARE UTILITIES & DRAWER ---
  function handleCompareCheckboxChange(e) {
    const id = e.target.getAttribute('data-id');
    const checked = e.target.checked;

    if (checked) {
      if (state.compareList.length >= 3) {
        alert('You can compare a maximum of 3 colleges side-by-side.');
        e.target.checked = false;
        return;
      }
      if (!state.compareList.includes(id)) {
        state.compareList.push(id);
      }
    } else {
      state.compareList = state.compareList.filter(item => item !== id);
    }

    localStorage.setItem('compareColleges', JSON.stringify(state.compareList));
    updateCompareState();
  }

  function updateCompareState() {
    const count = state.compareList.length;
    
    // Update badge numbers
    compareBadgeCount.textContent = `${count}/3`;

    if (count > 0) {
      const names = state.compareList.map(id => {
        const col = collegeData.colleges.find(c => c.id === id);
        return col ? col.shortName : '';
      }).filter(n => n !== '').join(', ');

      compareDrawerNames.textContent = names;
      compareDrawer.classList.add('active');
    } else {
      compareDrawerNames.textContent = 'Select colleges to check details side-by-side.';
      compareDrawer.classList.remove('active');
    }

    // Refresh colleges checklist checkbox status
    document.querySelectorAll('.compare-checkbox').forEach(cb => {
      const id = cb.getAttribute('data-id');
      cb.checked = state.compareList.includes(id);
    });
  }

  function clearCompareSelection() {
    state.compareList = [];
    localStorage.removeItem('compareColleges');
    updateCompareState();
    
    if (window.location.hash === '#compare') {
      renderComparisonMatrix();
    }
  }

  // --- COMPARE MATRIX PAGE RENDERER ---
  function renderComparisonMatrix() {
    const count = state.compareList.length;

    if (count === 0) {
      compareEmptyView.style.display = 'block';
      compareTableView.style.display = 'none';
      return;
    }

    compareEmptyView.style.display = 'none';
    compareTableView.style.display = 'block';

    const selectedColleges = state.compareList.map(id => collegeData.colleges.find(c => c.id === id)).filter(Boolean);
    const selectedBranch = compareBranchSelect.value;

    // --- DECISION INDICATOR LOGIC ---
    // Score colleges to find the "better" college (overall ranking, average package, and ROI)
    let bestScore = -1;
    let recommendedCollegeId = null;

    selectedColleges.forEach(col => {
      const feeInLakhs = col.fees / 100000;
      const roi = col.averagePackage / (feeInLakhs || 1);
      // Formula: higher placement + lower rank number + higher ROI gives higher score
      const score = (col.averagePackage * 10) - (col.nirfRank * 0.2) + (roi * 5);
      if (score > bestScore) {
        bestScore = score;
        recommendedCollegeId = col.id;
      }
    });

    // Build comparison headers
    let html = `
      <thead>
        <tr>
          <th class="property-name">Parameters</th>
          ${selectedColleges.map(c => `
            <th class="college-header-col">
              <button class="remove-compare-column-btn" data-id="${c.id}" aria-label="Remove college">
                <i data-lucide="x"></i>
              </button>
              <h4 class="compare-college-title">${c.shortName}</h4>
              <span class="compare-college-type">${c.type}</span>
            </th>
          `).join('')}
          ${Array(3 - count).fill(0).map(() => `<th class="college-header-col text-light" style="opacity: 0.4; font-size: 0.9rem; font-weight: 500; font-family: var(--font-sans);">Slot Empty</th>`).join('')}
        </tr>
      </thead>
      <tbody>
    `;

    // Row definitions with branch specific overrides, Min-Max Fee ranges, and Placement rates
    const rows = [
      {
        key: 'recommendation',
        label: 'Decision recommendation',
        class: 'highlight',
        formatter: (val, col) => {
          if (selectedColleges.length > 1) {
            if (col.id === recommendedCollegeId) {
              return `<span style="background-color: var(--success-light); color: var(--success); padding: 5px 12px; border-radius: 20px; font-weight: 700; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 4px;"><i data-lucide="award" style="width: 14px; height: 14px; fill: var(--success);"></i> Best Choice (High ROI)</span>`;
            }
            return `<span style="color: var(--text-light); font-size: 0.8rem; font-weight: 500;">Good Alternative Option</span>`;
          }
          return `<span style="color: var(--text-light); font-size: 0.8rem;">Compare 2+ colleges to see recommendation</span>`;
        }
      },
      { key: 'nirfRank', label: 'NIRF Rank', class: 'highlight', formatter: (val) => `#${val}` },
      { key: 'location', label: 'Location', formatter: (val) => val },
      { 
        key: 'feeRange', 
        label: 'Annual Fee Range (Min - Max)', 
        formatter: (val, col) => {
          return `₹${(col.minFee / 100000).toFixed(2)}L - ₹${(col.maxFee / 100000).toFixed(2)}L / year`;
        }
      },
      { 
        key: 'fees', 
        label: selectedBranch === 'overall' ? 'Annual Course Fees (Base)' : `${selectedBranch.toUpperCase()} Annual Fee`, 
        class: 'highlight', 
        formatter: (val, col) => {
          if (selectedBranch !== 'overall' && col.branches[selectedBranch]) {
            return `₹${(col.branches[selectedBranch].fees / 100000).toFixed(2)} Lakhs`;
          }
          return `₹${(val / 100000).toFixed(2)} Lakhs`;
        }
      },
      { 
        key: 'averagePackage', 
        label: selectedBranch === 'overall' ? 'Average Package (Overall)' : `${selectedBranch.toUpperCase()} Avg Package`, 
        class: 'highlight', 
        formatter: (val, col) => {
          if (selectedBranch !== 'overall' && col.branches[selectedBranch]) {
            return `${col.branches[selectedBranch].averagePackage} LPA`;
          }
          return `${val} LPA`;
        }
      },
      { 
        key: 'highestPackage', 
        label: selectedBranch === 'overall' ? 'Highest Package (Overall)' : `${selectedBranch.toUpperCase()} Highest Package`, 
        formatter: (val, col) => {
          if (selectedBranch !== 'overall' && col.branches[selectedBranch]) {
            return `${col.branches[selectedBranch].highestPackage} LPA`;
          }
          return `${val} LPA`;
        }
      },
      { 
        key: 'placementRate', 
        label: selectedBranch === 'overall' ? 'Placement Rate (Avg)' : `${selectedBranch.toUpperCase()} Placement Rate`, 
        class: 'highlight', 
        formatter: (val, col) => {
          if (selectedBranch !== 'overall' && col.branches[selectedBranch]) {
            return `<span style="color: var(--success); font-weight: 700;">${col.branches[selectedBranch].placementRate}%</span>`;
          }
          return `<span style="color: var(--success); font-weight: 700;">${col.overallPlacementRate}%</span>`;
        }
      },
      { key: 'campusSize', label: 'Campus Size', formatter: (val) => val },
      { key: 'hostels', label: 'Hostel System', formatter: (val) => val },
      { key: 'topRecruiters', label: 'Top Recruiters', type: 'recruiters' },
      { key: 'keySpecs', label: 'Highlights', type: 'specs' }
    ];

    rows.forEach(row => {
      html += `<tr><td class="property-name">${row.label}</td>`;
      
      selectedColleges.forEach(col => {
        const val = col[row.key];
        let cellContent = '';

        if (row.type === 'recruiters') {
          cellContent = val.map(r => `<span class="recruiter-pill-mini">${r}</span>`).join('');
        } else if (row.type === 'specs') {
          cellContent = `<ul class="styled-list" style="margin-bottom:0; gap: 4px;">` + 
            val.map(s => `<li style="font-size: 0.8rem; gap: 6px;"><i data-lucide="check" style="width:12px; height:12px; color:var(--secondary);"></i>${s}</li>`).join('') + 
            `</ul>`;
        } else if (row.class === 'highlight') {
          cellContent = `<span class="matrix-value highlight">${row.formatter ? row.formatter(val, col) : val}</span>`;
        } else {
          cellContent = `<span class="matrix-value">${row.formatter ? row.formatter(val, col) : val}</span>`;
        }

        html += `<td>${cellContent}</td>`;
      });

      // Fill empty slots
      for (let i = 0; i < 3 - count; i++) {
        html += `<td style="opacity: 0.3;">-</td>`;
      }

      html += `</tr>`;
    });

    html += `</tbody>`;
    collegesComparisonMatrix.innerHTML = html;
    lucide.createIcons();

    // Hook remove buttons
    collegesComparisonMatrix.querySelectorAll('.remove-compare-column-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        state.compareList = state.compareList.filter(item => item !== id);
        localStorage.setItem('compareColleges', JSON.stringify(state.compareList));
        updateCompareState();
        renderComparisonMatrix();
      });
    });
  }

  // --- REVIEWS PAGE CONTROLLER ---
  function populateReviewDropdown() {
    const list = collegeData.colleges;
    reviewCollegeFilter.innerHTML = `<option value="all">All Colleges</option>` + 
      list.map(c => `<option value="${c.id}">${c.shortName}</option>`).join('');
  }

  function renderReviewsFeed(collegeFilterId = 'all') {
    let reviewsList = [];

    // Collect reviews
    collegeData.colleges.forEach(col => {
      if (collegeFilterId === 'all' || col.id === collegeFilterId) {
        col.reviews.forEach(rev => {
          reviewsList.push({
            ...rev,
            collegeName: col.shortName
          });
        });
      }
    });

    if (reviewsList.length === 0) {
      reviewsFeedContainer.innerHTML = `
        <div class="review-feed-card text-center" style="padding: 40px 24px;">
          <h3>No Reviews Found</h3>
          <p class="text-muted">We don't have reviews listed for this selection yet.</p>
        </div>
      `;
      return;
    }

    reviewsFeedContainer.innerHTML = reviewsList.map(r => {
      const starsArr = Array(Math.floor(r.rating)).fill(0);
      const starsHtml = starsArr.map(() => `<i data-lucide="star"></i>`).join('');
      
      return `
        <article class="review-feed-card">
          <div class="review-header">
            <div class="reviewer-meta">
              <h4>${r.reviewer}</h4>
              <p>${r.batch}</p>
            </div>
            <div class="review-stars">
              ${starsHtml}
            </div>
          </div>
          
          <span class="review-college-tag">${r.collegeName}</span>
          <h3>"${r.title}"</h3>
          <p class="review-text">${r.text}</p>
          
          <div class="review-scores-grid">
            <div class="sub-score">Academics <span>${r.academics}/5</span></div>
            <div class="sub-score">Placements <span>${r.placement}/5</span></div>
            <div class="sub-score">Infrastructure <span>${r.infrastructure}/5</span></div>
            <div class="sub-score">Student Life <span>${r.studentLife}/5</span></div>
          </div>
        </article>
      `;
    }).join('');

    lucide.createIcons();
  }

  // --- EXAMS PAGE CONTROLLER ---
  function renderMiniExams() {
    const list = collegeData.exams.slice(0, 3);
    miniExamsContainer.innerHTML = list.map(ex => `
      <div class="exam-mini-item">
        <div>
          <h4>${ex.name}</h4>
          <p>${ex.conductingBody}</p>
        </div>
        <span class="deadline-badge active">Deadline: ${ex.deadline}</span>
      </div>
    `).join('');
  }

  function renderExamsList() {
    const list = collegeData.exams;
    examsCardsContainer.innerHTML = list.map(ex => `
      <div class="exam-card" id="exam-card-${ex.id}">
        <div class="exam-card-header">
          <h3>${ex.name}</h3>
          <span class="exam-conducting">${ex.fullName}</span>
        </div>
        
        <div class="exam-info-list">
          <div class="exam-info-row">
            <i data-lucide="calendar"></i>
            <div>
              <span class="label">Expected Dates</span>
              <span class="val">${ex.date}</span>
            </div>
          </div>

          <div class="exam-info-row">
            <i data-lucide="clock"></i>
            <div>
              <span class="label">Apply Before</span>
              <span class="val" style="color:var(--error); font-weight:700;">${ex.deadline}</span>
            </div>
          </div>

          <div class="exam-info-row">
            <i data-lucide="info"></i>
            <div>
              <span class="label">Conducting Body</span>
              <span class="val">${ex.conductingBody}</span>
            </div>
          </div>

          <div class="exam-info-row">
            <i data-lucide="shield"></i>
            <div>
              <span class="label">Eligibility Criteria</span>
              <span class="val">${ex.eligibility}</span>
            </div>
          </div>
        </div>

        <a href="${ex.officialLink}" target="_blank" rel="noopener noreferrer" class="outline-btn">
          Visit Official Portal <i data-lucide="external-link" style="width:14px; height:14px; display:inline-block; margin-left:4px;"></i>
        </a>
      </div>
    `).join('');
    
    lucide.createIcons();
  }

  // --- FAQ ACCORDION ---
  function renderFaqAccordion() {
    const list = collegeData.faqs;
    faqAccordionContainer.innerHTML = list.map((faq, idx) => `
      <div class="accordion-item" id="faq-item-${idx}">
        <button class="accordion-header" aria-expanded="false" data-index="${idx}">
          <span>${faq.question}</span>
          <i data-lucide="chevron-down" class="accordion-icon"></i>
        </button>
        <div class="accordion-content">
          <p>${faq.answer}</p>
        </div>
      </div>
    `).join('');

    lucide.createIcons();

    faqAccordionContainer.querySelectorAll('.accordion-header').forEach(headerBtn => {
      headerBtn.addEventListener('click', () => {
        const item = headerBtn.parentElement;
        const isActive = item.classList.contains('active');

        faqAccordionContainer.querySelectorAll('.accordion-item').forEach(el => {
          el.classList.remove('active');
          el.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
        });

        if (!isActive) {
          item.classList.add('active');
          headerBtn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // --- COLLEGE DETAIL MODAL ---
  function openCollegeModal(collegeId) {
    const col = collegeData.colleges.find(c => c.id === collegeId);
    if (!col) return;

    // Fill Modal Information
    document.getElementById('modal-college-type').textContent = col.type;
    document.getElementById('modal-college-name').textContent = col.name;
    document.getElementById('modal-college-location').textContent = col.location;
    document.getElementById('modal-about-text').textContent = col.about;
    document.getElementById('modal-stat-nirf').textContent = `#${col.nirfRank}`;
    document.getElementById('modal-stat-campus').textContent = col.campusSize;
    document.getElementById('modal-stat-hostels').textContent = col.hostels;

    // Render specs tags
    const specsContainer = document.getElementById('modal-key-specs-tags');
    specsContainer.innerHTML = col.keySpecs.map(spec => `<li class="spec-pill-lg">${spec}</li>`).join('');

    // Tab 2 details (Base values)
    document.getElementById('modal-detail-fees').textContent = `₹${(col.fees / 100000).toFixed(2)} Lakhs / yr`;
    document.getElementById('modal-detail-average').textContent = `${col.averagePackage} LPA`;
    document.getElementById('modal-detail-highest').textContent = `${col.highestPackage} LPA`;

    // Render branch table rows (now including Placement Rate column)
    const branchRowsContainer = document.getElementById('modal-branch-breakdown-rows');
    const branchNames = {
      cse: 'Computer Science & Engg (CSE)',
      aiml: 'AI & Machine Learning (AIML)',
      ece: 'Electronics & Comm (ECE)',
      me: 'Mechanical Engineering (ME)',
      ce: 'Civil Engineering (CE)'
    };
    
    branchRowsContainer.innerHTML = Object.keys(col.branches).map(bKey => {
      const b = col.branches[bKey];
      return `
        <tr style="border-bottom: 1px solid var(--border);">
          <td style="padding: 12px 16px; font-weight: 600; color: var(--text-main);">${branchNames[bKey]}</td>
          <td style="padding: 12px 16px;">₹${(b.fees / 100000).toFixed(2)} Lakhs</td>
          <td style="padding: 12px 16px; font-weight: 700; color: var(--secondary);">${b.averagePackage} LPA</td>
          <td style="padding: 12px 16px;">${b.highestPackage} LPA</td>
          <td style="padding: 12px 16px; font-weight: 700; color: var(--success);">${b.placementRate}%</td>
        </tr>
      `;
    }).join('');

    // Render recruiters
    const recruitersList = document.getElementById('modal-recruiters-list');
    recruitersList.innerHTML = col.topRecruiters.map(rec => `<span class="recruiter-tag">${rec}</span>`).join('');

    // Render reviews tab
    const modalReviewsContainer = document.getElementById('modal-reviews-list-container');
    if (col.reviews.length === 0) {
      modalReviewsContainer.innerHTML = `<p class="text-muted text-center">No student reviews recorded yet.</p>`;
    } else {
      modalReviewsContainer.innerHTML = col.reviews.map(rev => {
        const starsArr = Array(Math.floor(rev.rating)).fill(0);
        const starsHtml = starsArr.map(() => `<i data-lucide="star" style="width: 14px; height: 14px; fill: #fbbf24; color: #fbbf24;"></i>`).join('');
        
        return `
          <div class="modal-review-card">
            <div class="modal-review-header">
              <div>
                <span class="modal-reviewer-name">${rev.reviewer}</span>
                <span class="modal-reviewer-batch">(${rev.batch})</span>
              </div>
              <div style="display: flex; gap: 2px;">
                ${starsHtml}
              </div>
            </div>
            <p class="modal-review-text">"${rev.text}"</p>
          </div>
        `;
      }).join('');
    }

    // Reset Active Tab to 'About'
    modalTabs.forEach(t => t.classList.remove('active'));
    modalTabPanes.forEach(p => p.classList.remove('active'));
    
    modalTabs[0].classList.add('active');
    document.getElementById('modal-tab-about').classList.add('active');

    // Display Modal
    detailModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
  }

  // --- CONTACT FORM CONTROLLER ---
  function handleFormSubmit(e) {
    e.preventDefault();
    let isValid = true;

    const nameField = document.getElementById('contact-name');
    const emailField = document.getElementById('contact-email');
    const subjectField = document.getElementById('contact-subject');
    const messageField = document.getElementById('contact-message');

    if (!nameField.value.trim()) {
      nameField.parentElement.classList.add('invalid');
      isValid = false;
    } else {
      nameField.parentElement.classList.remove('invalid');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailField.value.trim() || !emailRegex.test(emailField.value.trim())) {
      emailField.parentElement.classList.add('invalid');
      isValid = false;
    } else {
      emailField.parentElement.classList.remove('invalid');
    }

    if (!subjectField.value) {
      subjectField.parentElement.classList.add('invalid');
      isValid = false;
    } else {
      subjectField.parentElement.classList.remove('invalid');
    }

    if (!messageField.value.trim()) {
      messageField.parentElement.classList.add('invalid');
      isValid = false;
    } else {
      messageField.parentElement.classList.remove('invalid');
    }

    if (isValid) {
      contactForm.reset();
      contactForm.style.display = 'none';
      contactSuccessBox.style.display = 'flex';
      lucide.createIcons();
    }
  }

});
