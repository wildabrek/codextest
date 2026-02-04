# Sistem Tasarımı (Öneri)

## Mimari Özet
- **Frontend**: React + TypeScript, rol bazlı erişim ve tenant seçimi.
- **Backend API**: Node.js (NestJS/Express) veya .NET; REST/GraphQL.
- **Veritabanı**: Postgres (multi-tenant izolasyon: schema veya row-level).
- **Dosya Depolama**: S3 uyumlu obje depolama.
- **Kimlik Doğrulama**: OAuth2/OIDC, JWT, MFA opsiyonel.

## Çok-Tenant Stratejisi
- **Row-level izolasyon**: `tenant_id` alanı ile veri ayrımı.
- Alternatif: **Schema-per-tenant** (daha güçlü izolasyon, daha yüksek operasyon maliyeti).

## Temel Modüller
1. **Tenant Yönetimi**: Üretici kaydı, plan yönetimi, kullanım metrikleri.
2. **Bayi Yönetimi**: Bayi profilleri, durum, lokasyon, sözleşme.
3. **Kontrol & Denetim**: Kontrol listeleri, form şablonları, görev atama.
4. **Raporlama**: Bayi performansı, üretim kontrol metrikleri.
5. **Bildirimler**: E-posta/SMS/push.

## Güvenlik ve Uyumluluk
- Veri izolasyonu, RBAC (rol tabanlı erişim).
- Loglama ve denetim izi.
- KVKK/GDPR uyumluluk gereksinimleri için veri saklama politikaları.

## Ölçeklenebilirlik
- API yatay ölçeklenebilir.
- Queue (örn. SQS/RabbitMQ) ile ağır işlemler.
- Çok-tenant cache stratejisi.
