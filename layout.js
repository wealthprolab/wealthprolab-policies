document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const navItems = [
    { href: "index.html", label: "Home" },
    { href: "overview.html", label: "Engine" },
    { href: "pricing.html", label: "Pricing" },
    { href: "terms.html", label: "Terms" },
    { href: "refund.html", label: "Refund" },
    { href: "privacy.html", label: "Privacy" },
    { href: "contact.html", label: "Contact" }
  ];

  const navLinks = navItems
    .map(item => {
      const active = currentPage === item.href ? ' class="active"' : "";
      return `<a href="${item.href}"${active}>${item.label}</a>`;
    })
    .join("");

  const headerTarget = document.getElementById("site-header");
  if (headerTarget) {
    headerTarget.innerHTML = `
      <header>
        <div class="wrap header-inner">
          <a href="index.html" class="brand-row" style="text-decoration:none;color:inherit;">
            <img src="assets/wp_monogram.png" alt="WealthPro Lab WP Monogram" class="brand-logo" />
            <div>
              <div class="brand">WealthPro Lab</div>
              <div class="tagline">Trade Like a Desk. Execute with Clarity.</div>
            </div>
          </a>
          <nav class="site-nav">
            ${navLinks}
          </nav>
        </div>
      </header>
    `;
  }

  const footerTarget = document.getElementById("site-footer");
  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer>
        &copy; 2026 WealthPro Lab. All rights reserved. &bull; Hyderabad, Telangana, India &bull;
        <a href="mailto:wealthprolab@gmail.com">wealthprolab@gmail.com</a>
      </footer>
    `;
  }
});
