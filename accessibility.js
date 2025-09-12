// accessibility.js - Add ARIA and keyboard navigation support
window.addEventListener('DOMContentLoaded', function() {
  // Example: Add ARIA roles
  document.body.setAttribute('role', 'main');
  // Example: Enable Enter key for menu
  var menuIcon = document.getElementById('menu-icon');
  if (menuIcon) {
    menuIcon.setAttribute('tabindex', '0');
    menuIcon.setAttribute('aria-label', 'Open navigation menu');
    menuIcon.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        menuIcon.click();
      }
    });
  }
});
