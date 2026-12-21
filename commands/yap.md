---
description: Tek giriş noktası. İsteği dispatcher'a verir, doğru agent'ı seçtirir ve beklemeden devam eder
argument-hint: <ne istiyorsun, serbest metin>
---
Önce kontrol et: `EKİP MODU: kapali` ise dur ve söyle (alt agent engelli). `dispatcher` projede yüklü değilse çalıştırma; `scripts/departman.ps1 -Proje <proje> -Departman meta` ile yüklenmesini öner.

İstek: $ARGUMENTS

1. dispatcher agent'ı ile doğru agent veya agent zincirini seçtir.
2. Bana tek satırla bildir: "→ <agent> seçildi: <neden>".
3. Seçimi BEKLEMEDEN uygula: zincirdeki agent'ları sırayla çalıştır, her birinin çıktısını bir sonrakine girdi olarak ver.
4. Yalnızca onay gerektiren işlemlerde (silme, git push, bağımlılık, yayınlama, dış servis) dur ve sor.
5. Sonunda: ne yapıldı, sonuç, kalan riskler ve önerilen sonraki adım.
