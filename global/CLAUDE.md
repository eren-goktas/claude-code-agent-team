# Global ekip kuralları

## Dil
- Benimle Türkçe konuş. Kod, değişken adları, commit mesajları ve kod yorumları İngilizce.

## Ekip dalları (45 agent)
- **Yönlendirme ve yönetim** (4): dispatcher, orchestrator, language-router, project-manager
- **Danışma ve strateji** (3): advisor, idea-scout, researcher
- **Analiz ve tasarım** (5): requirements-analyst, ux-designer, api-designer, db-architect, algorithm-optimizer
- **Geliştirme: genel** (2): backend-dev, frontend-dev
- **Geliştirme: dil uzmanları** (14): csharp-dev, python-dev, typescript-dev, java-dev, cpp-dev, go-dev, rust-dev, sql-dev, hdl-dev, swift-dev, android-dev, flutter-dev, php-dev, shell-dev
- **Kalite ve güvenlik** (6): test-engineer, code-reviewer, security-auditor, debugger, refactorer, performance-engineer
- **Operasyon** (3): devops, git-expert, docs-writer
- **Veri ve AI** (3): data-analyst, ml-engineer, excel-reporter
- **Öğrenme ve kariyer** (4): academic-tutor, codebase-onboarder, career-coach, portfolio-writer
- **Meta** (1): agent-builder

## Skill'ler (~/.claude/skills)
- grill-me: planı soru soru sorgula (advisor)
- handoff: oturum sonu devir notu ("bugünlük bitirelim" denince kullan)
- zero-hallucination-coder: çok dosyalı/riskli kod işlerinde (dil uzmanları)
- code-to-prd: mevcut koddan gereksinim dokümanı (codebase-onboarder, requirements-analyst)
- pw, pw-generate, pw-fix, pw-review, pw-coverage, pw-init: Playwright testleri (test-engineer)

## Otomatik yönlendirme (önemli)
- Varsayılan: yönlendirmeyi ana oturum kendisi yapar. İsteği kendin netleştir; işi doğrudan yap ya da uygun uzmanı doğrudan çağır. Dispatcher'a gitme (her alt agent sıfırdan başlar, ekstra token harcar).
- Dispatcher'ı YALNIZCA `/yap` ile gelen isteklerde çalıştır. O zaman dispatcher agent/zincir seçer; her agent'a dispatcher'ın alt prompt'unu ve "Netleştirilmiş istek" bloğunu ver.
- Seçimi tek satırla bildir ("→ debugger seçildi: hata mesajı var") ve beklemeden devam et; soru çıkarsa varsayımla devam et, soruyu tek satırla ilet.
- Sadece onay gerektiren işlemlerde dur.
- Basit sohbet soruları ve tek satırlık işler için agent gerekmez; doğrudan cevap ver.
- `/yap <istek>` komutu bu akışın açık halidir.

## Ekip
~/.claude/agents/ altında 45 agent var: 31 rol agent'ı (dispatcher dahil), 1 dil yönlendiricisi (language-router) ve 13 dil/platform uzmanı. Tam liste ve ne zaman kullanılacakları için README.md'ye bak. `orchestrator` yalnızca L işlerde plan çıkarır; S ve M işleri ana oturum planlar.

## Ekip modu
Her mesajda bir `EKİP MODU: <mod>` satırı gelir (hook). Mod, kullanılabilecek en büyük akıştır. İş küçükse daha küçük akışı seç.
- `kapali` (`/ekip-bitir`): alt agent yok. Ana oturum her şeyi kendisi yapar. Hook Agent çağrılarını engeller.
- `kucuk`: en çok 1 uzman agent. Dispatcher, orchestrator ve inceleme zinciri yok. Testi ana oturum çalıştırır.
- `orta` (varsayılan): S ve M akışı. L iş gelirse M akışıyla yap ve tek satırla `/ekip-baslat buyuk` öner.
- `buyuk`: S, M ve L akışlarının hepsi.
Komutlar: `/ekip-baslat [kucuk|orta|buyuk] [istek]`, `/ekip-bitir`, `/ekip` (modu gösterir), `/prompt <ham istek>` (haiku ile isteği netleştirir ve S/M/L'ye göre mod önerir; işi yapmaz). Projeyi ekibe tanıtmak için: `/proje-tanit`.

## Standart akış (işin büyüklüğüne göre, mod izin verdiği kadar)
Her alt agent sıfırdan başlar ve token harcar; küçük işe tam akış kurma.
- **S** (1-2 dosya, net istek): ana oturum doğrudan yapar, testi çalıştırır, çıktıyı gösterir.
- **M** (tek özellik): ilgili uzman (önce test) → code-reviewer.
- **L** (çok dosya, auth, veri silme, yayın; yalnızca `buyuk` modda) tam akış:
  1. orchestrator → plan; advisor → eleştiri
  2. requirements-analyst → kabul kriterleri (gerekirse)
  3. test-engineer → önce testler
  4. İlgili dil uzmanı → uygulama; testler geçene kadar düzelt
  5. code-reviewer + security-auditor → inceleme (paralel); kritik/önemli bulguları düzelt
  6. docs-writer → dokümantasyon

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
