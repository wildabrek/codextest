import Layout from '../components/Layout';
import SectionCard from '../components/SectionCard';
import StatCard from '../components/StatCard';
import StatusTable from '../components/StatusTable';

const stats = [
  { label: 'Aktif Bayi', value: '128', helper: 'Son 30 günde +12' },
  { label: 'Üretim Kontrolü', value: '412', helper: 'Bu hafta 78 görev' },
  { label: 'Açık Uygunsuzluk', value: '19', helper: 'Kritik 4 kayıt' },
  { label: 'Denetim Tamamlama', value: '%86', helper: 'Hedef %90' },
];

const topDealers = [
  { name: 'Ege Endüstri', city: 'İzmir', score: '92/100', status: 'Aktif', lastAudit: '3 gün önce' },
  { name: 'Marmara Teknik', city: 'Bursa', score: '78/100', status: 'Dikkat', lastAudit: '1 hafta önce' },
  { name: 'Toros Makina', city: 'Adana', score: '64/100', status: 'Gecikmiş', lastAudit: '2 hafta önce' },
];

const alerts = [
  {
    title: 'Kritik üretim sapması',
    detail: 'Kocaeli hattında sıcaklık limitleri aşıldı.',
    time: '20 dk önce',
  },
  {
    title: 'Geciken kontrol listesi',
    detail: 'Ankara bayi haftalık kontrolünü tamamlamadı.',
    time: '2 saat önce',
  },
  {
    title: 'Yeni bayi talebi',
    detail: 'Gaziantep bölgesi için yeni bayi kaydı bekliyor.',
    time: 'Dün',
  },
];

const Dashboard = () => {
  return (
    <Layout>
      <section className="hero">
        <div>
          <h2>Merkezi Operasyon Görünümü</h2>
          <p>
            Tüm üretici ve bayilerinizin performansını tek panelden izleyin, kontrol listelerini
            yönetin ve aksiyonları hızlandırın.
          </p>
        </div>
        <div className="hero-card">
          <h3>Bugünün Öncelikleri</h3>
          <ul>
            <li>12 bayi için denetim planı oluştur.</li>
            <li>4 kritik uygunsuzluğu doğrula.</li>
            <li>Yeni üretici talebini onayla.</li>
          </ul>
          <button className="primary-button" type="button">
            Aksiyonları Gör
          </button>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="two-column">
        <SectionCard
          title="Bayi Sağlık Skoru"
          description="En çok aksiyon gerektiren bayiler ve son denetim bilgileri."
        >
          <StatusTable rows={topDealers} />
        </SectionCard>
        <SectionCard title="Anlık Uyarılar" description="Operasyonel riskler ve bekleyen onaylar.">
          <div className="alert-list">
            {alerts.map((alert) => (
              <div key={alert.title} className="alert-item">
                <div>
                  <strong>{alert.title}</strong>
                  <p>{alert.detail}</p>
                </div>
                <span>{alert.time}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <SectionCard
        title="Üretim Kontrol Akışı"
        description="Bayi bazlı üretim kontrollerini ve sorumlu ekipleri yönetin."
      >
        <div className="pipeline">
          <div>
            <h4>Kontrol Şablonları</h4>
            <p>58 aktif şablon, 12 yeni taslak.</p>
          </div>
          <div>
            <h4>Görev Atamaları</h4>
            <p>Bugün 36 görev atandı, 8’i kritik.</p>
          </div>
          <div>
            <h4>Onay Bekleyenler</h4>
            <p>5 bayi için yönetici onayı gerekiyor.</p>
          </div>
        </div>
      </SectionCard>
    </Layout>
  );
};

export default Dashboard;
