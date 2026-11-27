# Template Website Usaha

Template website statis berbahasa Indonesia untuk usaha kecil, jasa, atau profesional. Tampilannya responsif dan tidak memerlukan framework, instalasi paket, maupun server backend.

## Menjalankan secara lokal

Dari folder proyek, jalankan:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser. (Bisa juga gunakan ekstensi Live Server di editor.)

## Mengganti identitas dan konten

1. Buka `site-config.js`.
2. Ubah nama usaha, deskripsi, email, nomor telepon, alamat, dan nama layanan pada `SITE_CONFIG`.
3. Sesuaikan teks contoh pada `index.html`, `about.html`, `contact.html`, dan `privacy.html` dengan informasi yang benar.
4. Ganti warna dan tampilan pada `styles.css` bila diperlukan.

Nomor telepon ditulis dengan kode negara, hanya angka untuk tautan WhatsApp (contoh: `6281234567890`). Jangan masukkan data pribadi pengunjung ke dalam template.

## Robots dan sitemap

`robots.txt` mengizinkan mesin pencari merayapi situs. `sitemap.xml` berisi daftar halaman situs.
Sebelum website dipublikasikan, ganti semua `https://example.com` di `sitemap.xml` dengan alamat website Anda yang sebenarnya, termasuk nama folder jika website berada di dalam folder.
Kemudian tambahkan alamat lengkap sitemap ke `robots.txt`, misalnya:

```text
Sitemap: https://namabisnis.com/sitemap.xml
```

Letakkan `robots.txt` di akar domain (misalnya `https://namabisnis.com/robots.txt`). Jika website berada di dalam folder, alamat sitemap harus menyertakan nama folder tersebut.

## Halaman

- `index.html` — halaman utama dan ringkasan layanan
- `about.html` — tentang usaha
- `contact.html` — kontak dan formulir yang membuka aplikasi email pengunjung
- `privacy.html` — kebijakan privasi dasar yang perlu disesuaikan dengan praktik usaha

Situs ini hanya front-end statis. Formulir kontak tidak mengirim data ke server; pengunjung mengirim pesan melalui aplikasi email mereka. Jika nanti ditambah analitik, cookie, formulir server, atau layanan pihak ketiga, perbarui kebijakan privasi agar sesuai.
