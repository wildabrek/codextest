const navItems = [
  { label: 'Dashboard', active: true },
  { label: 'Üreticiler', active: false },
  { label: 'Bayiler', active: false },
  { label: 'Üretim Kontrolleri', active: false },
  { label: 'Kalite & Denetim', active: false },
  { label: 'Raporlar', active: false },
  { label: 'Ayarlar', active: false },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">UB</div>
        <div>
          <strong>ÜreticiBayii</strong>
          <p>Çok-tenant Yönetim</p>
        </div>
      </div>
      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${item.active ? 'active' : ''}`}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p>Plan: Pro (SaaS)</p>
        <span>1.240 aktif kullanıcı</span>
      </div>
    </aside>
  );
};

export default Sidebar;
