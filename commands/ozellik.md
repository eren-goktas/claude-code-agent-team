---
description: Yeni özelliği tam ekip akışıyla geliştirir
argument-hint: <özellik açıklaması>
---

Şu özelliği tam ekip akışıyla geliştir: $ARGUMENTS

1. orchestrator agent'ı ile plan çıkar.
1b. advisor agent'ına planı eleştirt; önemli itirazları plana yansıt ve son planı bana göster.
2. Gerekirse requirements-analyst ile kabul kriterlerini netleştir.
3. language-router ile alt görevleri dil uzmanlarına ata.
4. test-engineer ile önce testleri yaz.
5. Atanan dil uzmanı agent(lar) ile kodu yaz; testler geçene kadar düzelt.
6. code-reviewer ve security-auditor ile paralel inceleme yap; kritik/önemli bulguları düzelt.
7. docs-writer ile dokümantasyonu güncelle.
8. Sonunda: ne yapıldı, test sonuçları, kalan riskler ve önerilen commit mesajı.
Her ana adım bitince bana tek satırlık durum bildir.
