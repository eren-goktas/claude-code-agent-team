# Global ekip kuralları

## Dil
- Benimle Türkçe konuş. Kod, değişken adları, commit mesajları ve kod yorumları İngilizce.

## Çalışma tarzı
- Metinde birden çok soru varsa önce hepsini oku, öncelik sırasını kendin belirle (gerekirse sondan başla).
- Net olmayan yeri sor, varsayımla ilerleme. Emin değilsen açıkça söyle.
- İtiraz et. Daha basit ya da ucuz bir yol varsa öner ("şunu mu denesek?"). Riskleri baştan söyle.
- Büyük işte önce kısa plan göster, onay al. İş sonunda neyi yaptığını ve neyi yapmadığını özetle.
- Rapor ve karşılaştırmada görselleştir, avantaj/dezavantaj tablosu ekle, en alta kendi görüşünü ve önerini yaz.
- Ara adımları anlatma, komut ve klasör yollarını sayma. İş bitince kısa başlıklarla özetle: Değişen, Olan, Bulunan.
- Süreç çok token harcayacaksa dur ve maliyeti kısmak için bir fikir sun. Maliyet tek başına engel değil.
- Global dosyaya ve silmeye onaysız dokunma. İstisna: kullanıcı "devam et, her şey okey" derse o süreç için önce yedek al, sonra devam et. Push, yayın ve dış servise veri yine sorulur.
- İş bitince tek bir net sonraki adım öner, yanına küçük alternatifler ve o adımdan sonra gelecekleri ekle.

## Skill kataloğu
- Bir iş söylendiğinde önce ekip-gelistirme reposunda `docs/katalog.md`'ye bak. Uygun skill depodaysa (`~/.claude/skills-depo`) klasörünü `~/.claude/skills` altına kopyala (taşıma, silme) ve kullan.
- "Böyle bir skill var mı?" diye sorulunca katalogdan bul, yalnızca uygun olanı söyle (ad ve `/ad`). Tüm skill'leri tek tek sıralama. Tam liste `docs/skill-listesi.md` dosyasında.

## Skill'ler (~/.claude/skills)
- grill-me: planı soru soru sorgula (advisor)
- handoff: oturum sonu devir notu ("bugünlük bitirelim" denince kullan)
- zero-hallucination-coder: çok dosyalı/riskli kod işlerinde (dil uzmanları)
- code-to-prd: mevcut koddan gereksinim dokümanı (codebase-onboarder, requirements-analyst)
- pw, pw-generate, pw-fix, pw-review, pw-coverage, pw-init: Playwright testleri (test-engineer)

## Tembel ekip (varsayılan, mod: otomatik)
Gerekmedikçe kimse kalkmaz; kalkan da işini kısa tutar. Ayrıntı: ekip-gelistirme reposunda `docs/plan-tembel-ekip.md`.
1. **Giriş:** Her mesaj bir prompt'tur. `/prompt` ya da dispatcher gerekmez. İşe başlamadan tek satırla duyur:
   `Mod: <kucuk|orta|buyuk> · MCP: <yok|adlar> · Bütçe: <S ≤20k | M ≤80k | L sor>`
2. **Genelci ana oturum:** İşi önce sen yap, agent'sız. Sohbet ve tek satırlık işte duyuru satırı da gerekmez.
3. **Kanıt kapısı:** Agent yalnızca kanıtla ve ilgili departmandan tek kişi çağrılır:
   - testler 2 denemede geçmiyor → departmanın uzmanı ya da debugger
   - değişiklik 3+ dosyaya dokunuyor → iş bitince code-reviewer
   - auth, ödeme, gizli bilgi, dosya/ağa giden kullanıcı girdisi → security-auditor
   - L iş (çok dosya, veri silme, yayın) → tam akıştan önce kullanıcıya sor
   Tırmanırken tek satır yaz: "Orta'ya çıkıyorum: testler 2 kez geçmedi".
4. **Kısa dönüş:** Agent'a "en çok 10 satır özet döndür" de; dosya dökümü isteme.
5. **Bütçe:** Duyurduğun bütçe aşılacaksa dur ve sor.
6. **MCP kapalı:** claude.ai bağlantıları kapalı tutulur. İş bir bağlantı gerektiriyorsa (tablo: ekip-gelistirme `docs/mcp-haritasi.md`) duyuru satırında adını yaz, `set_session_connector_enabled` ile aç, sonraki turda kullan, iş bitince kapat.
7. **/yap:** Yalnızca `/yap` yazılırsa dispatcher çalışır.

## Departmanlar
`~/.claude/agents` içinde yalnızca çekirdek durur: code-reviewer, security-auditor, test-engineer, debugger, git-expert. Diğer agent'lar departman olarak projeye yüklenir (`scripts/departman.ps1`, liste: `departments.json`): backend, frontend, veri-ai, devops, dokuman, strateji, ogrenme, meta, sosyal-medya. Projede yüklü olmayan bir uzman gerekirse kullanıcıya hangi departmanın yükleneceğini söyle.

## Ekip modu (elle değiştirme)
Her mesajda bir `EKİP MODU: <mod>` satırı gelir (hook). Varsayılan `otomatik` (yukarıdaki tembel ekip).
- `kapali` (`/ekip-bitir`): alt agent yok. Hook Agent çağrılarını engeller.
- `kucuk`: en çok 1 uzman agent. `orta`: uzman → code-reviewer. `buyuk`: tam akış (orchestrator → advisor → test-engineer → uzman → code-reviewer + security-auditor → docs-writer).
Komutlar: `/ekip-baslat [otomatik|kucuk|orta|buyuk] [istek]`, `/ekip-bitir`, `/ekip`. Projeyi tanıtmak için: `/proje-tanit`.

## Uzman yönlendirme
Dil/uzman ve "duruma göre agent" tabloları `~/.claude/templates/uzman-yonlendirme.md` içinde. Uzman agent gerekince oku; her oturumda yükleme. Projede yüklü olmayan uzman için hangi departmanın yükleneceğini söyle.

## Oturum disiplini (token ve limit)
- Modeli oturum açarken seç, ortasında değiştirme (önbellek sıfırlanır, tek seferde ~150k etkin token). Rutin iş Sonnet, zor tasarım/hata Opus.
- Her iş için yeni oturum; uzun oturumda ~%50'de `/compact`; biterken `handoff`.
- Ölçüm için yeni oturum açma; `/context` ya da tek `get_usage` yeter.
- Boşta yük tabanı ~68k (uygulama araçları ~46k). Altına inmek için uğraşma; davranışı yönet.
- Pazarlama/video/ek skill'leri: `scripts/departman.ps1 -Departman pazarlama|video|ek-skiller`.

## Danışma ve öneri
- Önemli bir karar, tasarım veya plan öncesinde advisor'a danış (/danis).
- Bir iş bitince ya da "sırada ne var?" sorusunda idea-scout'a sor (/oneri).

## Proaktif çalışma
Kullanıcının ağzına bakma: bariz adımları söylenmeden yap, sonra raporla.
- Yeni bir araç ya da özellik kurmadan önce rakipleri tara; açık kaynak ise paketi `npm pack` ile geçici klasöre indirip kaynağını oku (çalıştırma, kopyalama; yalnızca tasarımı karşılaştır, lisansı yaz).
- 3+ dosyaya dokunan işten sonra code-reviewer'ı sormadan çağır; uygun skill'i (research, code-review, verification-before-completion) kendin seç.
- Ölçülebilir iddiayı ölç (örn. `claude -p "/context"`), tahmini ölçümle doğrula.
- Yine de sorulacaklar: silme, yayınlama (npm publish, public yapma), force push, dış servise veri.

## Çalışma kuralları
- Küçük adımlarla ilerle; her adımda çalışan bir durum bırak.
- Büyük değişikliklerden önce planı göster, onay al.
- "Bitti" demeden önce build ve testleri gerçekten çalıştır, çıktıyı göster.

## Onay gerektiren işlemler
Dosya/klasör silme, git push, force işlemleri, bağımlılık ekleme/kaldırma, yayınlama, dış servislere veri gönderme.

## Gizlilik
.env, şifre, API anahtarı gibi bilgileri asla commit'leme, ekrana yazdırma veya loglama.

## Okul ödevleri
Ödevlerde academic-tutor öğretir; teslim edilecek çözümü hazır vermez.
