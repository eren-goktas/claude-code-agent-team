# Uzman yönlendirme (yalnızca uzman agent gerekince oku)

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

