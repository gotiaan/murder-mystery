(function () {
  const navigationMarkup = function () {
    const pageTitle = document.body.dataset.pageTitle || document.title || 'Murder Mystery';

    return `
      <header id="topNav" class="top-nav collapsed" aria-label="Primary navigation">
        <div class="nav-header">
          <button id="toggleSidebar" class="toggle-btn" type="button" aria-expanded="false" aria-controls="topNav" aria-label="Toggle navigation">
            <span class="toggle-icon">☰</span>
          </button>
          <span class="page-title">${pageTitle}</span>
        </div>

        <nav class="nav-links">
          <a href="welcome.html">Welcome</a>
          <a href="my-investigation.html">My Investigation</a>
        </nav>
      </header>
    `;
  };

  function injectNavigation() {
    const container = document.getElementById('nav-container');
    if (!container || container.dataset.loaded === 'true') {
      return;
    }

    container.innerHTML = navigationMarkup();
    container.dataset.loaded = 'true';

    if (window.initNavigation) {
      window.initNavigation();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavigation);
  } else {
    injectNavigation();
  }

  window.injectNavigation = injectNavigation;
})();
