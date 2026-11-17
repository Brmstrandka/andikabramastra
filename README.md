# Andika Bramastra — Portfolio (Static HTML)

## Struktur Folder

```
portfolio/
├── index.html          ← Home
├── about.html          ← About
├── experience.html     ← Experience
├── certification.html  ← Certification
├── contact.html        ← Contact
├── css/
│   ├── style.css
│   └── theme.css
├── js/
│   ├── script.js
│   └── i18n.js         ← Terjemahan IND/ENG
└── assets/
    ├── images/
    │   ├── profile.jpeg
    │   ├── prototype.jpeg
    │   ├── camera1.jpeg
    │   ├── camera2.jpeg
    │   ├── rangkaian.jpeg
    │   ├── design.jpeg
    │   ├── final.jpeg
    │   ├── instiki.png
    │   └── dwijendra.png
    └── files/
        ├── Andika_Bramastra_CV.pdf
        ├── Andika_Excel.pdf
        ├── IT Specialist — Networking.pdf
        ├── Getting Started with Azure IoT Hub.pdf
        ├── Azure Create a Virtual Machine & Deploy a Web Server.pdf
        ├── Google Ads for Beginners.pdf
        └── SolarPutty GNS3 Terminal Emulation.pdf
```

## Cara Hosting

### GitHub Pages (Gratis)
1. Buat repository baru di GitHub (misal: `portfolio`)
2. Upload semua file ke repository
3. Masuk ke Settings → Pages
4. Source: Deploy from branch → main → / (root)
5. Save → website live di `https://username.github.io/portfolio`

### Netlify (Gratis, Mudah)
1. Buka netlify.com → Sign up
2. Drag & drop folder `portfolio/` ke dashboard Netlify
3. Otomatis live dalam beberapa detik

### Vercel (Gratis)
1. Buka vercel.com → Sign up dengan GitHub
2. Import repository → Deploy

## Yang Perlu Ditambahkan
Letakkan file gambar dan PDF ke folder `assets/` sesuai struktur di atas.
Semua path sudah sesuai (relatif, tanpa `/` di depan).
