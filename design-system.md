# Referans Tasarım Sistemi Dokümantasyonu (`elenagonci.com`)

> Bu doküman, `https://elenagonci.com` sitesinin tam ekran masaüstü (`1440×900`) ve mobil (`390×844`) görünümlerinin canlı Chrome DevTools incelemesi sonucunda çıkarılmıştır.

---

## 1. Renk Paleti (Color Tokens)

| Token / Kullanım | Değer | Açıklama |
|---|---|---|
| `--bg-page` | `#ffffff` (`rgb(255, 255, 255)`) | Ana sayfa arka planı (`#achievements`, `#highlights`, `#playground`, `#contact`) |
| `--bg-surface` | `#fafafa` (`rgb(250, 250, 250)`) | Masaüstü Hero, Basın şeridi (`#press`) ve Süper Güç (`#pillar-stack`) arka planı |
| `--text-primary` | `#000000` (`rgb(0, 0, 0)`) | Ana başlıklar (`h1`, `h2`) |
| `--text-body` | `#1e1e1e` (`rgb(30, 30, 30)`) | Gövde metinleri |
| `--text-muted` | `rgba(0, 0, 0, 0.5)` (`oklab(0 0 0 / 0.5)`) | Hero alt başlığı, açıklamalar |
| `--text-subtle` | `rgba(0, 0, 0, 0.55)` | Üst menü çubuğu metinleri |
| `--glass-bg` | `rgba(255, 255, 255, 0.3)` (`oklab(0.999994 ... / 0.3)`) | Masaüstü widget'ları ve Dock cam efekti |
| `--glass-topbar` | `rgba(255, 255, 255, 0.7)` | Üst menü çubuğu (`h-7` / `28px`) |
| `--glass-border` | `rgba(255, 255, 255, 0.45)` (`0.8px solid`) | Widget ve Dock kenarlığı |
| `--border-hairline` | `rgba(0, 0, 0, 0.08)` – `rgba(0, 0, 0, 0.10)` | Bölüm ayırıcı çizgiler ve basın kartı kenarlıkları |
| `--border-window` | `rgba(0, 0, 0, 0.15)` | `about-me.txt` pencere kenarlığı |
| `--accent-finder` | `#0069d9` (`rgb(0, 105, 217)`) | Klasör hover/seçili etiket arka planı (macOS Finder mavisi) |
| `--tooltip-bg` | `rgba(0, 0, 0, 0.75)` | Dock ikon tooltip arka planı |
| `--dock-work` | `linear-gradient(180deg, #5FB0FF, #2E7CF6)` | Dock İş/Projeler ikonu |
| `--dock-achievements` | `linear-gradient(180deg, #C489FB, #8231E8)` | Dock Başarılar ikonu |
| `--dock-about` | `linear-gradient(180deg, #FF7A93, #F92D50)` | Dock Hakkımda ikonu |
| `--dock-contact` | `linear-gradient(180deg, #4FDE73, #1FB84A)` | Dock İletişim ikonu |

---

## 2. Tipografi (Typography)

- **Ana Font Ailesi:** `"Bricolage Grotesque", sans-serif` (İkincil `@font-face`: `clepto`)
- **Ölçekler:**
  - **Gövde (`body`):** `16px`, weight `400`, line-height `24px` (`1.5`)
  - **Üst Menü Çubuğu:** `11px`, weight `500`, `rgba(0, 0, 0, 0.55)`
  - **Hero `h1`:** `48px`, weight `800`, line-height `50.4px` (`1.05`), letter-spacing `-1.2px`
  - **Hero Alt Metin:** `16px`, weight `400`, line-height `26px`, `max-width: 576px`
  - **Bölüm `h2` (`#achievements`):** `30px`, weight `800`, line-height `36px`, letter-spacing `-0.75px`
  - **Süper Güç `h2`:** `30px`, weight `700`, line-height `37.5px`, `max-width: 448px`
  - **Dock Tooltip:** `11px`, `#ffffff`

---

## 3. Boşluklar (Spacing & Layout Pixels)

- **İçerik Konteyneri (Referans):** `max-width: 1060px` *(Not: Kullanıcı talebinde `1440px` olarak güncellenecek)*
- **Üst Menü Çubuğu Yüksekliği:** `28px` (`h-7`)
- **Bölüm İç Boşlukları (Padding):**
  - Standart bölümler (`#achievements`, `#highlights`): `80px 24px` (`py-20 px-6`)
  - Basın şeridi (`#press`): `64px 0px` (`py-16`)
  - Playground (`#playground`): `112px 24px` (`py-28 px-6`)
  - Hakkımda & İletişim (`#about`, `#contact`): `64px 24px` (`py-16 px-6`)
- **Widget Boyutları (Masaüstü):**
  - Analog Saat: `150 × 150px`
  - Takvim: `150 × 150px`
  - Müzik Çalar: `320 × 150px`
  - Hava Durumu: `320 × 108px`
  - Fotoğraf Widget'ı: `150 × 150px`
  - App Launcher: `262 × 118px` (5×2 ikon ızgarası)
  - Masaüstü Klasörleri: `80px` genişlik (sağ sütun)
- **Dock:**
  - İkon taban boyutu: `40 × 40px` (hover büyütme ile `~60 × 60px`)
  - Tooltip konumu: `-36px` (`-top-9`)
- **Süper Güçler (`#pillar-stack`):**
  - Toplam konteyner yüksekliği: `2544px`
  - Her bir kart yüksekliği: `636px` (`calc(100dvh - 6rem)`)

---

## 4. Köşe Eğimleri (Border Radius)

- **Cam Widget'lar & Dock:** `16px` (`rounded-2xl`)
- **Dock İkonları (Squircle):** `24%`
- **Basın Kartları & `about-me.txt` Penceresi:** `12px` (`rounded-xl`)
- **Süper Güç Klasör Kartları:** `30px 30px 0px 0px` (üst köşeler yuvarlatılmış fiziksel dosya klasörü formu + sol üstte klasör kulakçığı)
- **Klasör İsim Etiketleri:** `5px`
- **Tooltip:** `6px` (`rounded-md`)

---

## 5. Gölgeler ve Cam Efektleri (Shadows & Backdrop)

- **Cam Efektli Widget'lar & Dock:**
  - `backdrop-filter: blur(40px) saturate(1.5)`
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 8px 32px rgba(0, 0, 0, 0.12)`
- **Üst Menü Çubuğu:**
  - `backdrop-filter: blur(12px)`
- **Basın Kartları:**
  - `box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05)`
- **`about-me.txt` Penceresi:**
  - `box-shadow: 0 18px 50px 0 rgba(0, 0, 0, 0.1)`

---

## 6. Animasyonlar, Süreler, Easing ve Sticky Hareketler

### Easing ve Süreler
- **Hero Giriş Animasyonu (`hero-line`):** `0.7s cubic-bezier(0.22, 1, 0.36, 1) both`
  - Satır 1: `0.05s` gecikme
  - Satır 2: `0.18s` gecikme
  - Alt metin: `0.34s` gecikme
- **Hover Mikro Geçişleri (Klasör, Kartlar, Butonlar):** `0.15s cubic-bezier(0.4, 0, 0.2, 1)`
- **Awwwards / Yan Rozet Görünürlük Geçişi:** `transition: opacity 0.3s ease` (sayfa `0` konumunda gizli, hero geçilince görünür)
- **Basın Marquee (`marquee-scroll`):** `96s linear infinite` (`.marquee-track:hover` üzerinde `animation-play-state: paused`)
- **Diğer `@keyframes`:** `fadeup`, `cardin`, `text-shimmer`, `pulse`

### Sticky (Yapışkan) Davranışlar
1. **Hero Masaüstü:** `position: sticky; top: 0; height: 100dvh; overflow: hidden` — Sayfa aşağı kaydırıldıkça sabit kalır, `z-50` katmanlı sonraki bölümler üzerine kayarak kapanır.
2. **Yüzen Dock:** `position: sticky; top: 16px; z-index: 60` (`md:-mt-32 md:h-32`) — Hero'nun altından başlar, hero geçildikten sonra ekranın üstünden `16px` aşağıda sabitlenerek tüm sayfa boyunca takip eder.
3. **4 Süper Güç Klasör Kartları:** Her kart `position: sticky; top: 96px` (`md:top-24`), artan `z-index` değerleriyle (`10`, `11`, `12`, `13`) kaydırdıkça üst üste biner.

### Etkileşim Testleri (Hover & Tıklama)
- **Klasör Hover:** İkon `scale(1.05)` büyür; etiket `bg-white/70`'den `#0069d9` arka plan + beyaz metne geçer.
- **Dock İkon Hover:** JS tabanlı macOS fisheye büyümesi (`40px` → `~60px`) ve `-36px` üstte tooltip açılır.
- **Müzik Çalar:** Tıklayınca 30 sn önizleme çalar, buton `Pause` olur ve ilerleme sayacı akar (`0:00` → `-0:30`).
- **Widget'lar:** Masaüstünde `cursor-grab / active:cursor-grabbing` ile sürüklenebilir.
- **`THE FUTURE +` (`about-me.txt`):** Tıklayınca gizli içerik akıcı şekilde açılır (`opacity: 1`).

### Mobil (`390×844`) Davranışı
- Referans sitede mobilde üst bar, saat, hava durumu ve müzik çalar gizleniyor; biyografi cam kart içine alınıyor, 2 sütunlu takvim + fotoğraf ve altında 4 sütunlu klasör ızgarası gösteriliyor. Süper Güç kartları `sticky` yerine `static` akışa dönüyor.
