function initNavigation() {
  const topNav = document.getElementById('topNav');
  const toggleButton = document.getElementById('toggleSidebar');

  if (!topNav || !toggleButton || toggleButton.dataset.bound === 'true') {
    return;
  }

  const toggleIcon = toggleButton.querySelector('.toggle-icon');

  toggleButton.addEventListener('click', () => {
    const isCollapsed = topNav.classList.toggle('collapsed');
    toggleButton.setAttribute('aria-expanded', String(!isCollapsed));
    toggleIcon.textContent = isCollapsed ? '☰' : '✕';
  });

  toggleButton.dataset.bound = 'true';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNavigation);
} else {
  initNavigation();
}

window.initNavigation = initNavigation;
