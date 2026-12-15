::: {align="center"}
# 🧭 IT-TechMap

### *Navigate Your Future in Technology.*

**Peta interaktif untuk menjelajahi profesi, spesialisasi, dan ekosistem
kerja di dunia Information Technology.**

[![Next.js](https://img.shields.io/badge/Next.js-14.1.0-000000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.2-149eca?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind
CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

🌐 **Live Website:**
[https://it-tech-map-psi.vercel.app/](https://it-tech-map.vercel.app/)\
💻 **Source Code:**
[github.com/zero-route/IT-TechMap](https://github.com/zero-route/IT-TechMap)

------------------------------------------------------------------------

### `EXPLORE` · `UNDERSTAND` · `CHOOSE YOUR PATH`
:::

------------------------------------------------------------------------

## 🛰️ 01 --- Mission Brief

> **IT-TechMap adalah portal eksplorasi karier di dunia teknologi
> informasi.** Platform ini membantu pengguna memahami berbagai profesi
> IT melalui gambaran pekerjaan sehari-hari, tanggung jawab, jenjang
> karier, serta perangkat software dan hardware yang digunakan di
> lingkungan kerja.

Dunia IT bukan hanya tentang menjadi programmer. Ada banyak jalur
profesional yang saling terhubung: mulai dari IT Support, Network
Engineering, System Administration, Cybersecurity, Software Development,
DevOps, Data, Design, hingga kepemimpinan teknologi.

IT-TechMap memetakan jalur-jalur tersebut ke dalam satu direktori visual
yang mudah dijelajahi.

### 🎯 The Core Idea

**Mengubah pertanyaan "Saya ingin bekerja di bidang IT, tetapi harus
mulai dari mana?" menjadi eksplorasi yang lebih terarah.**

Pengguna dapat menemukan bidang yang menarik, membaca gambaran
profesinya, memahami aktivitas kerja, mengenali tools yang digunakan,
dan melihat contoh jenjang perkembangan karier.

## 🧩 02 --- The Problem We Solve

  -----------------------------------------------------------------------
  Tantangan                           Pendekatan IT-TechMap
  ----------------------------------- -----------------------------------
  Dunia IT memiliki banyak            Mengelompokkan profesi berdasarkan
  spesialisasi yang sulit dibedakan   bidang kerja

  Nama jabatan sering terdengar mirip Memberikan ringkasan fokus dan
                                      tanggung jawab

  Pemula tidak tahu pekerjaan         Menampilkan daftar tugas dan contoh
  sehari-hari suatu posisi            pekerjaan

  Tidak tahu software yang perlu      Menampilkan software yang umum
  dipelajari                          digunakan

  Tidak tahu perangkat fisik yang     Menampilkan hardware dan peralatan
  dibutuhkan                          pendukung

  Sulit membayangkan perkembangan     Menampilkan contoh level profesi
  karier                              
  -----------------------------------------------------------------------

### 👥 Who Is It For?

-   🎓 Pelajar dan mahasiswa yang sedang mengenal dunia IT.
-   🌱 Pemula yang ingin menentukan jalur belajar.
-   🧑‍💻 Career switcher yang ingin masuk ke industri teknologi.
-   🛠️ Praktisi IT yang ingin mengenal spesialisasi lain.
-   🧭 Siapa pun yang ingin memahami hubungan antara profesi, tools, dan
    pekerjaan nyata.

------------------------------------------------------------------------

## 🗺️ 03 --- Explore the IT Landscape

IT-TechMap mengorganisasi direktori ke dalam **9 bidang utama**. Katalog
`src/data/ProfessionData.js` memuat lima entri profesi pada
masing-masing bidang.

  ------------------------------------------------------------------------
               ID              Bidang                Fokus eksplorasi
  ---------------------------- --------------------- ---------------------
              `01`             🎧 **Support &        Bantuan teknis,
                               Service**             layanan pengguna,
                                                     troubleshooting

              `02`             🖥️ **System &         Sistem operasi,
                               Server**              server, database,
                                                     administrasi

              `03`             🌐 **Network &        Jaringan, routing,
                               Infrastructure**      perangkat,
                                                     infrastruktur

              `04`             🛡️ **Cybersecurity**  Pertahanan, analisis
                                                     ancaman, pengujian
                                                     keamanan

              `05`             💻 **Software         Pengembangan aplikasi
                               Engineering**         dan rekayasa
                                                     perangkat lunak

              `06`             ☁️ **DevOps & Cloud** Otomasi, CI/CD,
                                                     cloud, container,
                                                     infrastruktur

              `07`             📊 **Data &           Data analysis, data
                               Analytics**           science, business
                                                     intelligence

              `08`             🎨 **Design &         UI/UX, desain produk,
                               Product**             manajemen produk

              `09`             🧭 **IT Management**  Manajemen proyek,
                                                     koordinasi,
                                                     kepemimpinan IT
  ------------------------------------------------------------------------

### 🧠 What You Can Learn From Each Profession

  Elemen                 Penjelasan
  ---------------------- -----------------------------------------------------
  🪪 Identitas profesi   Nama, ikon, kategori, dan ringkasan
  📋 Tugas harian        Tanggung jawab dan aktivitas
  🧪 Contoh pekerjaan    Gambaran pekerjaan nyata atau skenario tugas
  📈 Jenjang karier      Contoh level dari junior hingga senior/lead
  🧰 Software            Aplikasi, platform, dan tools yang umum digunakan
  🔩 Hardware            Perangkat fisik, instrumen, dan peralatan pendukung

> Daftar software dan hardware merupakan referensi pengenalan ekosistem
> kerja. Kebutuhan sebenarnya dapat berbeda berdasarkan perusahaan,
> industri, dan spesialisasi.

------------------------------------------------------------------------

## 🔎 04 --- How the Map Works

### A simple exploration flow

``` text
       ┌──────────────────────────┐
       │       OPEN IT-TECHMAP    │
       │    it-tech-map.vercel    │
       └────────────┬─────────────┘
                    ▼
       ┌──────────────────────────┐
       │       EXPLORE FIELDS     │
       │    9 bidang teknologi    │
       └────────────┬─────────────┘
                    ▼
       ┌──────────────────────────┐
       │      SEARCH / FILTER     │
       │   Cari profesi tertentu  │
       └────────────┬─────────────┘
                    ▼
       ┌──────────────────────────┐
       │     SELECT A PROFESSION  │
       │    Buka halaman detail   │
       └────────────┬─────────────┘
                    ▼
       ┌──────────────────────────┐
       │      STUDY THE ROLE      │
       │ Tasks · Tools · Hardware │
       │       Career Levels      │
       └────────────┬─────────────┘
                    ▼
       ┌──────────────────────────┐
       │      PLAN YOUR PATH      │
       │ Tentukan bidang belajar  │
       └──────────────────────────┘
```

### ✨ Main Features

-   **🔍 Profession Search** --- mencari profesi berdasarkan nama,
    ringkasan, atau bidang.
-   **🧱 Category Explorer** --- menjelajahi kelompok profesi melalui
    kartu kategori.
-   **🎯 Category Filter** --- menampilkan profesi dari bidang yang
    dipilih.
-   **📄 Profession Detail** --- halaman khusus untuk setiap profesi.
-   **📋 Daily Responsibilities** --- melihat gambaran tugas dan
    tanggung jawab.
-   **🧰 Software & Hardware Reference** --- mengenali perangkat kerja
    yang relevan.
-   **📈 Career Levels** --- memahami contoh jenjang karier.
-   **📱 Responsive Interface** --- direktori dapat diakses melalui
    browser desktop maupun mobile.

------------------------------------------------------------------------

## 🏗️ 05 --- Under the Hood

IT-TechMap dibangun sebagai aplikasi web menggunakan **Next.js App
Router**. Arsitekturnya berpusat pada katalog data profesi yang menjadi
sumber informasi untuk halaman utama dan halaman detail.

### System Overview

``` text
┌─────────────────────────────────────────────┐
│                 USER / BROWSER              │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│                 NEXT.JS APP                 │
│                                             │
│  app/layout.jsx      Root layout            │
│  app/page.jsx        Homepage / directory   │
│  app/profesi/[id]    Dynamic detail route    │
└──────────────────────┬──────────────────────┘
                       ▼
┌─────────────────────────────────────────────┐
│              PROFESSION DATA                │
│                                             │
│  ProfessionData.js  → Profession catalogue  │
│  theme.js           → Category theme        │
└──────────────────────┬──────────────────────┘
                       │
             ┌─────────┴─────────┐
             ▼                   ▼
┌──────────────────────┐ ┌──────────────────────┐
│   COMMON COMPONENTS  │ │    DETAIL VIEW       │
│ Navbar / Footer      │ │ DetailHeader         │
│ SearchBar / Cards    │ │ JobDescription       │
│ ProfessionIcon       │ │ Software / Hardware  │
└──────────┬───────────┘ └──────────┬───────────┘
           └────────────┬──────────┘
                        ▼
┌─────────────────────────────────────────────┐
│       SEARCH · BROWSE · READ · NAVIGATE     │
└─────────────────────────────────────────────┘
```

### 🧱 Architecture Notes

**1. App Router --- `app/`**

Next.js mengelola routing berdasarkan struktur folder.

-   `app/page.jsx` adalah halaman direktori utama.
-   `app/profesi/[id]/page.jsx` adalah dynamic route untuk detail
    profesi.
-   `app/layout.jsx` menyediakan root layout, metadata, navbar, dan
    footer.

**2. Data Layer --- `src/data/`**

`ProfessionData.js` menyimpan katalog profesi. Data ini menjadi sumber
utama untuk menampilkan daftar dan halaman detail.

`theme.js` memetakan ID kategori ke judul, label filter, dan warna
aksen.

**3. UI Layer --- `src/components/`**

-   `common/` --- elemen antarmuka yang digunakan bersama.
-   `detail/` --- komponen penyusun informasi detail profesi.

**4. Dynamic Profession Pages**

`app/profesi/[id]/page.jsx` menggunakan `generateStaticParams()` untuk
membaca ID profesi dari katalog dan menyiapkan halaman detail saat
build.

**5. Client-side Search and Filtering**

Homepage menggunakan React state untuk query pencarian, kategori aktif,
dan status perluasan daftar. `useMemo` digunakan untuk menyaring dan
membentuk daftar profesi yang ditampilkan.

------------------------------------------------------------------------

## 🧬 06 --- Repository Blueprint

``` text
IT-TechMap/
│
├── app/
│   ├── layout.jsx
│   ├── globals.css
│   ├── page.jsx
│   │
│   └── profesi/
│       └── [id]/
│           ├── page.jsx
│           └── ProfesiDetailView.jsx
│
├── src/
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar
│   │   │   ├── Footer
│   │   │   ├── SearchBar
│   │   │   ├── CardProfesi
│   │   │   └── ProfessionIcon
│   │   │
│   │   └── detail/
│   │       ├── DetailHeader
│   │       ├── JobDescription
│   │       ├── ToolSection
│   │       ├── SoftwareList
│   │       └── HardwareList
│   │
│   └── data/
│       ├── ProfessionData.js
│       └── theme.js
│
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

  -----------------------------------------------------------------------
  Path                                Responsibility
  ----------------------------------- -----------------------------------
  `app/`                              Routing, page composition, layout,
                                      global styles

  `app/page.jsx`                      Homepage, search, filter, category
                                      directory

  `app/profesi/[id]/`                 Dynamic detail page for each
                                      profession

  `src/data/ProfessionData.js`        Single source of truth for
                                      profession content

  `src/data/theme.js`                 Category labels and accent colors

  `src/components/common/`            Shared navigation, cards, icons,
                                      and common UI

  `src/components/detail/`            Components for profession detail
                                      content

  `src/assets/images/`                Location for local profession image
                                      assets

  `next.config.js`                    Next.js configuration, including
                                      remote image patterns

  `tailwind.config.js`                Tailwind CSS theme and content
                                      configuration

  `postcss.config.js`                 PostCSS configuration

  `jsconfig.json`                     JavaScript project/editor
                                      configuration
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## ⚙️ 07 --- Technology Stack

  Technology              Version in `package.json` Purpose
  --------------------- --------------------------- ----------------------------------------
  ▲ Next.js                                `14.1.0` React framework and App Router
  ⚛️ React                                `^18.2.0` Component-based interface
  🎨 Tailwind CSS                          `^3.4.1` Utility-first styling
  🎭 Lucide React                        `^0.344.0` Interface icons
  🧩 PostCSS                              `^8.4.35` CSS transformation pipeline
  🔧 Autoprefixer                        `^10.4.18` CSS vendor prefix handling
  🟨 JavaScript / JSX                           --- Application logic and React components
  ▲ Vercel                                      --- Deployment platform

### Why This Stack?

-   **Next.js App Router** provides file-system routing and static
    generation for profession pages.
-   **React** powers interactive search, filtering, and reusable UI.
-   **Tailwind CSS** supports the project's custom visual system.
-   **Lucide React** supplies consistent line icons.
-   **Vercel** provides a straightforward deployment target.

> Version numbers refer to dependency declarations in `package.json`,
> not necessarily exact installed versions in every environment.

------------------------------------------------------------------------

## 🎨 08 --- Visual Identity

### `DARK NEON · CYBER · MINIMAL`

  Design element          Character
  ----------------------- -----------------------------------------
  🌑 Base background      `#09090b`
  🟣 Primary accent       `#a855f7`
  💗 Supporting accents   Fuchsia and cyan
  🪟 Panel style          Glassmorphism
  ✨ Heading style        Duotone white-to-purple/fuchsia
  🧭 Category identity    Individual accent colors
  🧩 UI language          Dark, technical, minimal, card-oriented

**Visual details**

-   **Duotone headings** emphasize key words through a purple-to-fuchsia
    gradient.
-   **Glass panels** create depth without making the layout visually
    heavy.
-   **Category accents** help users distinguish areas of the IT
    landscape.
-   **Icons** make profession cards easier to scan.

**Asset note:** The repository currently uses remote placeholder images
from `placehold.co` for profession imagery. `next.config.js` registers
the corresponding remote image pattern. `src/assets/images/` is
available for replacing placeholders with original assets.

------------------------------------------------------------------------

## 🧾 09 --- Data Model

Profession entries are stored in JavaScript objects inside
`src/data/ProfessionData.js`.

A simplified representation:

``` js
{
  id: "network-engineer",
  name: "Network Engineer",
  iconName: "Network",
  summary: "Merancang dan mengelola infrastruktur jaringan...",

  tasks: [
    "Merancang topologi jaringan",
    "Mengonfigurasi router dan switch",
    "Menganalisis performa jaringan"
  ],

  levels: [
    "Junior Network Engineer",
    "Network Engineer",
    "Principal Network Architect"
  ],

  software: [
    {
      name: "Wireshark",
      purpose: "Analisis paket jaringan"
    }
  ],

  hardware: [
    {
      name: "Optical Power Meter",
      purpose: "Mengukur daya sinyal fiber optik"
    }
  ]
}
```

### Why a centralized catalogue?

-   A single data source keeps the directory and detail pages
    consistent.
-   Adding a profession does not require creating a completely new route
    component.
-   `generateStaticParams()` uses profession IDs to prepare detail
    routes.
-   Category themes are managed separately from profession descriptions.

### Add a new profession

1.  Open `src/data/ProfessionData.js`.
2.  Find the appropriate category inside `categoryGroups`.
3.  Add a profession object using the existing data shape.
4.  Give the profession a unique `id`.
5.  Add summary, tasks, career levels, software, and hardware.
6.  Ensure the icon ID is supported by the icon component.
7.  Run the build and verify the generated detail page.

------------------------------------------------------------------------

## 🚀 10 --- Run Locally

### Prerequisites

-   Node.js compatible with Next.js 14
-   npm
-   Git

### Installation

``` bash
git clone https://github.com/zero-route/IT-TechMap.git
cd IT-TechMap
npm install
npm run dev
```

Open the application at:

``` text
http://localhost:3000
```

### Production build

``` bash
npm run build
npm run start
```

### Available scripts

  Command           Description
  ----------------- ----------------------------------------------
  `npm run dev`     Start local development server
  `npm run build`   Create production build
  `npm run start`   Start production server
  `npm run lint`    Run the lint command declared by the project

------------------------------------------------------------------------

## ☁️ 11 --- Deployment

The project is configured for deployment on **Vercel**.

1.  Push the repository to GitHub.
2.  Import the repository into Vercel.
3.  Let Vercel detect the Next.js framework.
4.  Run the deployment.
5.  Open the generated deployment URL.

The repository README describes deployment as requiring no additional
configuration for the current application setup.

------------------------------------------------------------------------

## 🔐 12 --- Scope, Accuracy & Limitations

IT-TechMap is an **informational career directory**, not a recruitment
platform, certification provider, or job vacancy database.

-   Career levels are illustrative examples, not a universal promotion
    structure.
-   Job responsibilities vary by company, industry, and team size.
-   Listed software and hardware are examples, not mandatory
    requirements for every role.
-   The catalogue is curated content; it does not automatically reflect
    every new job title or technology trend.
-   Placeholder images should be replaced with appropriate original or
    properly licensed assets before treating the site as a finished
    visual catalogue.

The platform helps users explore and compare career directions. Actual
career decisions should also consider interests, practical experience,
local job requirements, and current industry demand.

------------------------------------------------------------------------

## 🛠️ 13 --- Future Roadmap

Potential improvements:

-   [ ] **Career Path Navigator** --- visualize possible transitions
    between related professions.
-   [ ] **Skill Matrix** --- map technical skills expected for each
    role.
-   [ ] **Learning Roadmaps** --- provide beginner-to-advanced learning
    sequences.
-   [ ] **Certification Guide** --- list relevant certifications with
    official references.
-   [ ] **Real Project Examples** --- show sample tasks and portfolio
    ideas.
-   [ ] **Profession Comparison** --- compare two roles side by side.
-   [ ] **Bookmark System** --- save interesting professions locally.
-   [ ] **Original Profession Illustrations** --- replace placeholders
    with consistent artwork.
-   [ ] **Content Review Metadata** --- show when a profession entry was
    last reviewed.
-   [ ] **Accessibility Improvements** --- strengthen keyboard
    navigation and screen-reader support.

------------------------------------------------------------------------

## 🧭 14 --- Project Philosophy

::: {align="center"}
### The IT industry is bigger than one job title.

**There is more than one way to build a career in technology.**

IT-TechMap exists to make those possibilities easier to see.

`DISCOVER` → `UNDERSTAND` → `LEARN` → `BUILD`

### Find your direction. Map your future.

------------------------------------------------------------------------

**IT-TechMap** · *A map of possibilities in Information Technology.*

[🌐 Open Website](https://it-tech-map.vercel.app/) · [💻 GitHub
Repository](https://github.com/zero-route/IT-TechMap)
:::
