// nav.js – injects the shared header/nav into every page
(function() {
  function buildNav() {
    const session = JSON.parse(sessionStorage.getItem('sirehcare_session') || 'null');
    const role    = session ? session.role : null;
    const page    = location.pathname.split('/').pop() || 'index.html';

    const isActive = (href) => href === page ? ' active' : '';

    let authLinks = '';
    if (!role) {
      authLinks = `
        <a href="user-login.html"  class="nav-link${isActive('user-login.html')}">User Login</a>
        <a href="admin-login.html" class="nav-link${isActive('admin-login.html')}">Admin Login</a>`;
    } else if (role === 'user') {
      authLinks = `
        <a href="user-dashboard.html" class="nav-link${isActive('user-dashboard.html')}">Dashboard</a>
        <a href="#" class="nav-link" id="logoutBtn">Logout</a>`;
    } else {
      authLinks = `
        <a href="admin-dashboard.html" class="nav-link${isActive('admin-dashboard.html')}">Admin Dashboard</a>
        <a href="#" class="nav-link" id="logoutBtn">Logout</a>`;
    }

    const html = `
    <header class="site-header">
      <div class="header-top">
        <span>🌿 Sireh Park Tree Maintenance System</span>
        <span>Copyright &copy; 2024</span>
      </div>
      <div class="header-main">
        <a href="index.html" class="site-logo">
          <div class="logo-icon">🌳</div>
          <div>
            <div class="logo-text">SIREHCARE</div>
            <div class="logo-sub">Park Management</div>
          </div>
        </a>
        <nav class="site-nav">
          <a href="index.html"  class="nav-link${isActive('index.html')}">Home</a>
          <a href="nfc-read.html" class="nav-link${isActive('nfc-read.html')}">NFC</a>
          ${authLinks}
        </nav>
      </div>
    </header>`;

    document.body.insertAdjacentHTML('afterbegin', html);

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('sirehcare_session');
        alert('Successfully logged out!');
        location.href = 'index.html';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildNav);
  } else {
    buildNav();
  }
})();
