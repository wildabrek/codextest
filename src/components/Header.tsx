const Header = () => {
  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">Üretici SaaS</p>
        <h1>Yönetim Paneli</h1>
      </div>
      <div className="top-bar-actions">
        <div className="tenant-pill">Aktif Tenant: Arda Makina</div>
        <button className="primary-button">Yeni Bayi Ekle</button>
      </div>
    </header>
  );
};

export default Header;
