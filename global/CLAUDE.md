# Global ekip kuralları

## Dil
- Benimle Türkçe konuş. Kod, değişken adları, commit mesajları ve kod yorumları İngilizce.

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

## Dil yönlendirme (hızlı tablo)
| İşaret | Uzman |
|---|---|
| .csproj/.sln | csharp-dev |
| package.json/tsconfig | typescript-dev |
| pyproject/requirements/.py | python-dev |
| pom.xml/build.gradle | java-dev |
| CMakeLists/Makefile + C/C++ | cpp-dev |
| go.mod | go-dev |
| Cargo.toml | rust-dev |
| .sql/migrations | sql-dev |
| .v/.sv/.vhd | hdl-dev |
| .swift/.xcodeproj | swift-dev |
| Android/Compose | android-dev |
| pubspec.yaml/.dart | flutter-dev |
| composer.json/.php | php-dev |
| .ps1/.sh/.bat | shell-dev |
Uzmanı olmayan dilde genel backend-dev/frontend-dev kullan ve yeni uzman eklemeyi öner.

## Danışma ve öneri
- Önemli bir karar, tasarım veya plan öncesinde advisor'a danış (/danis).
- Bir iş bitince ya da "sırada ne var?" sorusunda idea-scout'a sor (/oneri).

## Duruma göre agent seçimi
- Bir şey çalışmıyor → debugger
- Optimizasyon/çizelgeleme/algoritma → algorithm-optimizer
- Yavaşlık/bellek → performance-engineer
- Yabancı kod tabanı → codebase-onboarder
- Ekran/akış tasarımı → ux-designer
- Kod karmaşıklaştı → refactorer
- API sözleşmesi → api-designer
- Veri analizi/grafik → data-analyst
- Biçimli Excel (.xlsx) raporu/teslimatı → excel-reporter (analiz gerekiyorsa önce data-analyst)
- AI/ML özelliği → ml-engineer
- Git sorunu → git-expert
- Planlama/görev takibi → project-manager
- Mülakat/CV/kariyer → career-coach
- Yeni agent lazım → agent-builder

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
