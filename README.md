# Website Sandra Viona

Website profil satu halaman (HTML, CSS, dan JavaScript biasa). Tidak perlu instalasi apa pun: klik dua kali `index.html` untuk melihatnya di browser.

## Mengubah isi

| Yang ingin diubah | Caranya |
| --- | --- |
| Teks, link, pengalaman, skill | Edit `js/content.js` |
| Foto | Ganti `assets/images/profil-sandra-#2.jpg`, atau ubah `about.photo.src` di `js/content.js` (persegi, misalnya 1000 × 1000 px; ditampilkan bulat, di bawah 300 KB) |
| CV | Simpan PDF sebagai `assets/cv-sandra-viona.pdf` |
| Judul tab dan deskripsi saat link dibagikan | Edit `<title>`, `description`, `og:title`, dan `og:description` di `index.html` |
| Warna dan ukuran | Edit bagian `:root` di `css/styles.css` |

Nama file harus persis sama, termasuk huruf kecilnya.

- **Foto belum ada:** halaman menampilkan kotak placeholder.
- **CV belum ada:** setelah online, tombol Download CV nonaktif dan muncul catatan "CV available on request by email." Tombol aktif sendiri begitu PDF di-upload.

### Mengisi HR Learning & Projects, Certifications, dan Insights

Ketiganya menampilkan `-` selama `items` kosong. Isi `items` di `js/content.js`, contohnya:

```js
certifications: {
  label: "Certifications & Training",
  placeholder: "-",
  items: [
    {
      title: "Nama sertifikat",
      organization: "Penyelenggara",
      period: "Jan 2027",
      description: "Penjelasan singkat.",
      link: { label: "View certificate", url: "https://..." }
    }
  ]
},
```

Hanya `title` yang wajib.

Kalau halaman mendadak kosong setelah diedit, biasanya ada tanda koma atau kutip yang terhapus di `js/content.js`.

## Online-kan dengan GitHub Pages

1. Buat repository baru yang **Public** di GitHub.
2. Pilih **Add file → Upload files**, lalu masukkan semua isi folder ini. `index.html` harus berada di halaman utama repository, bukan di dalam subfolder.
3. Buka **Settings → Pages**. Di **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Alamatnya menjadi `https://<username>.github.io/<nama-repo>/`.

Setiap perubahan yang di-commit ke `main` akan tampil otomatis.
