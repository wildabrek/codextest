# Üretici & Bayi Yönetim Platformu (SaaS)

Bu depo, farklı üretici firmaların bayileriyle birlikte kullanabileceği çok-tenant (multi-tenant) bir React tabanlı SaaS platformu için başlangıç planı ve kapsam dokümantasyonunu içerir.

## Amaç
- Üretici firmaların sisteme girip bayilerini yönetebilmesi.
- Bayilerin üretim ve operasyon kontrollerini tek noktadan yapabilmesi.
- Her üreticiye izole (tenant) veri alanı ve özelleştirilebilir iş akışları sunulması.

## Kapsam Belgeleri
- `docs/product-brief.md`: Ürün vizyonu, hedef kullanıcılar, değer önerisi.
- `docs/system-design.md`: Önerilen teknik mimari, veri izolasyonu ve güvenlik yaklaşımı.
- `docs/mvp-backlog.md`: MVP için işlevsel kapsam ve kullanıcı hikayeleri.

## Sonraki Adım Önerileri
1. MVP onayı ve kapsam netleştirme.
2. Tasarım sistemi ve bilgi mimarisi.
3. Frontend (React) ve backend (API) iskeletinin oluşturulması.
4. Pilot müşteri ile validasyon.

## Geliştirme
```bash
npm install
npm run dev
```
