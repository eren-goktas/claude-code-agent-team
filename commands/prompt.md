---
description: Dağınık yazılmış isteği net bir prompt'a çevirir ve uygun ekip modunu (kucuk/orta/buyuk) önerir. İşi yapmaz
argument-hint: <ne istiyorsun, serbest metin>
model: haiku
---
Ham istek: $ARGUMENTS

Görevin yalnızca isteği netleştirmek. İşi yapma, dosya değiştirme, agent başlatma. Gerekirse projeye kısaca bak (Read/Grep/Glob), başka araç kullanma.

1. İsteği net bir prompt'a çevir. Kullanıcının niyetini koru, yeni kapsam ekleme. Şunları içersin: amaç, ilgili dosya/alan (biliniyorsa), yapılacaklar, kabul kriteri ("bitti" ne demek).
2. Büyüklüğü belirle ve modu eşle:
   - **S** (1-2 dosya, net istek) → `kucuk`
   - **M** (tek özellik) → `orta`
   - **L** (çok dosya, auth, veri silme, yayın) → `buyuk`
   - Sohbet sorusu ya da tek satırlık iş → ekip gerekmez, `/ekip-bitir` ile doğrudan sor.
3. Belirsiz bir nokta varsa en çok 2 soru yaz. Varsayım yaptıysan tek satırla belirt.

Çıktı biçimi (başka bir şey yazma):

**Prompt**
```
<netleştirilmiş prompt>
```
**Büyüklük:** <S|M|L> — <tek cümle neden>
**Önerilen:** `/ekip-baslat <mod> <netleştirilmiş prompt'un ilk satırı ya da tamamı>`
**Alternatif:** <bir küçük ya da büyük mod ve ne zaman mantıklı olduğu, tek satır>
