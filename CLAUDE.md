# ekip-gelistirme

## Amaç
`~/.claude` altındaki Claude Code agent ekibinin kaynağı (agent'lar, komutlar, şablonlar, global kurallar, hook'lar). Tek kullanıcı: repo sahibi.

## Teknoloji yığını
- Markdown: agent ve komut tanımları (`agents/*.md`, `commands/*.md`, `global/CLAUDE.md`, `templates/`)
- Node.js: ekip modu hook'u (`hooks/ekip-modu.js`), test çatısı `node:test`
- PowerShell: kurulum betiği (`scripts/kur.ps1`)

## Komutlar
- Build: yok
- Test: `node --test hooks/`
- Kur: `powershell -File scripts/kur.ps1` (önce tarihli yedek alır; `settings.json`'a dokunmaz)
- PowerShell betikleri bu makinede `-ExecutionPolicy Bypass` ister: `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/kur.ps1 -SadeceCekirdek` (aynısı `scripts/departman.ps1` için)

## Mimari
- `agents/` agent tanımları (her birinde `model:` katmanı)
- `commands/` slash komutları (`/yap`, `/ekip-baslat`, `/ekip-bitir`, `/ekip`, `/prompt`, `/proje-tanit` ...)
- `hooks/` ekip modu hook'u ve testleri; mod `~/.claude/state/ekip-modu` dosyasında
- `global/CLAUDE.md` global ekip kuralları
- `templates/` proje şablonları
- `docs/` kararlar ve ölçümler (`docs/olcumler.md`)

## İş kuralları
- Varsayılan ekip modu `otomatik`. `kapali` modda guard hook `Agent|Task` çağrılarını engeller.
- Dispatcher yalnızca `/yap` ile; orchestrator yalnızca L işlerde.

## Projeye özel kurallar
- Repo tek doğru kaynak; `~/.claude`'a yalnızca `scripts/kur.ps1` ile ve kullanıcı onayıyla kur.
- `~/.claude/settings.json` elle ve onayla değiştirilir.
- Kod, commit ve yorumlar İngilizce; kullanıcıyla Türkçe.
