---
description: Hatayı debugger ile kök nedenine kadar inceler, testle sabitleyip düzeltir
argument-hint: <hata açıklaması veya hata mesajı>
---
Önce kontrol et: `EKİP MODU: kapali` ise dur ve söyle (alt agent engelli). `language-router` projede yüklü değilse çalıştırma; `scripts/departman.ps1 -Proje <proje> -Departman meta` ile yüklenmesini öner.

Şu hatayı düzelt: $ARGUMENTS

1. debugger agent'ı ile hatayı yeniden üret ve kök nedeni kanıtıyla bul.
2. test-engineer ile hatayı yakalayan, şu an BAŞARISIZ olan bir test yaz.
3. language-router'a göre ilgili dil uzmanıyla düzelt; tüm testleri çalıştır.
4. code-reviewer ile değişikliği incelet.
5. Belirti, kök neden, düzeltme ve test sonucunu özetle.
