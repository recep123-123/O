OMNINOMICS v6.7 — Incremental Performans ve Kalibrasyon Motoru

Bu sürüm v6.6.1 üzerine kuruludur.

Eklenenler:
1. Incremental/vectorized worker backtest sayfası.
2. Block bootstrap Monte Carlo; serial korelasyonu tamamen kıran düz permütasyon yerine blok örnekleme.
3. Basitleştirilmiş Deflated Sharpe metriği; preset/optimizer seçimi sonrası overfit riskini daha dürüst gösterir.
4. Out-of-sample holdout kontrolü: son %20 veri ayrı test edilir.
5. CVD-price divergence canlı overlay’i: backtestte kapalı, canlıda düşük ağırlıkla devrede.
6. Coinbase premium düşük ağırlıklı makro overlay’i: backtestte kapalı.
7. Volatility-targeted sizing: yüksek volatilitede riskScale düşer, sakin volatilitede kontrollü artar.
8. Journal Brier score kalibrasyonu: kalite skorlarının gerçekleşme ile uyumu ölçülür.
9. Worker/service worker cache sürümü v670'e yükseltildi.

Not: Ana backtest hâlâ canlı analyze sinyal simülasyonunu kullanır; V6.7 sayfası hızlı incremental araştırma ve kalibrasyon amaçlıdır.
