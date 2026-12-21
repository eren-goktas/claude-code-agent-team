---
description: Ekibi açar ve modu seçer (otomatik, kucuk, orta, buyuk). Mod verilmezse otomatik. Moddan sonra istek yazılırsa o modda hemen başlar
argument-hint: [otomatik|kucuk|orta|buyuk] [istek]
---
Argümanlar: $ARGUMENTS

Ekip modu hook tarafından zaten kaydedildi. Bu mesajdaki `EKİP MODU:` satırı geçerli modu gösterir.
- İlk kelime `otomatik`, `kucuk`, `orta`, `buyuk` değilse ve boş da değilse modu değiştirme. Geçerli seçenekleri tek satırla söyle ve dur.
- Moddan sonra istek yoksa tek satırla onayla: "Ekip açık: <mod> — <bu modda nasıl çalışılacağı>". Başka bir şey yapma.
- Moddan sonra istek varsa tek satırla modu onayla, sonra isteği bu modun izin verdiği akışla hemen yap.
