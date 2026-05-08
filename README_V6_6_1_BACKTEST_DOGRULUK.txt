OMNINOMICS v6.6.1 — Backtest Doğruluk Hotfix

Bu sürüm v6.6 üzerine uygulanmıştır.

Eklenen/düzeltilenler:
1. CVD/Futures/Fear&Greed canlı overlayleri backtest sırasında kapatıldı.
2. Backtest sinyali üretilirken window.__omniBacktestMode koruması eklendi.
3. Worker simülasyonunda aynı mumda stop/TP kontrolü eklendi.
4. Gap-aware stop exit eklendi: gap stop seviyesini geçtiyse open fiyatı dikkate alınır.
5. Dinamik slippage opsiyonu eklendi.
6. Düz/yatay piyasa filtresi backtest sinyal üretim aşamasına eklendi.
7. MOCK/simülasyon verisinde backtest varsayılan olarak kapatıldı.
8. Backtest ekranına canlı overlaylerin devre dışı olduğuna dair etiket eklendi.

Not: Bu sürüm backtest sonuçlarını daha düşük gösterebilir; amaç sonuçları şişirmek değil, daha gerçekçi hale getirmektir.
