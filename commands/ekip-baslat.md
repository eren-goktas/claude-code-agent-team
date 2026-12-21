---
description: Ekibi açar ve modu seçer (kucuk, orta, buyuk). Mod verilmezse orta. Moddan sonra istek yazılırsa o modda hemen başlar
argument-hint: [kucuk|orta|buyuk] [istek]
---
Argümanlar: $ARGUMENTS

Ekip modu hook tarafından zaten kaydedildi. Bu mesajdaki `EKİP MODU:` satırı geçerli modu gösterir.
- İlk kelime `kucuk`, `orta`, `buyuk` değilse ve boş da değilse modu değiştirme. Geçerli seçenekleri tek satırla söyle ve dur.
- Moddan sonra istek yoksa tek satırla onayla: "Ekip açık: <mod> — <bu modda nasıl çalışılacağı>". Başka bir şey yapma.
- Moddan sonra istek varsa tek satırla modu onayla, sonra isteği bu modun izin verdiği akışla hemen yap.
