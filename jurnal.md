# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [ Muhammad Jibril ]

**Kelas:** [ 11 ]

**Nama Proyek:** Dashboard Hafalan Santri [ project- ]

**Link Vercel:** [ - ]

---

## ðŸ—ï¸ 1. Definisi Stack & Arsitektur

*Jelaskan perencanaan tingkat tinggi (high-level planning) dari aplikasimu sebelum mulai menulis kode. Seorang arsitek perangkat lunak harus tahu alat apa yang dipakai dan di mana meletakkannya.*

- **Lingkungan Pengembangan:** ReactJS dengan Vite
- **Routing:** `react-router-dom`
- **Styling:** [ CSS Modules ]
- **Manajemen State:** `useState` & `localStorage`
- **AI Code Editor / LLM Assistant:** [ ChatGPT ]

**Alasan Pemisahan Komponen:***Tuliskan alasan logismu mengapa kamu membagi komponen seperti Header, Footer, atau Card. Bagaimana struktur folder `src/components` milikmu?*

> [ Pada project ini saya masih menggunakan satu file App.jsx karena fitur aplikasi masih sederhana. Aplikasi hanya menampilkan dashboard data santri dan tombol untuk menambah atau mengurangi jumlah hafalan juz. ]
> 

---

## ðŸ—£ï¸ 2. Strategi Prompting

*Vibecoding membutuhkan kemampuan komunikasi yang jelas dengan AI. Tuliskan 1 atau 2 prompt andalan yang kamu gunakan untuk membangun fitur kompleks (misalnya saat menyambungkan LocalStorage dengan form contact).*

**Prompt 1 (Fokus pada Logika / State):**

> "[ "Buatkan dashboard santri React menggunakan useState dengan fitur tambah dan kurang jumlah juz" ]"
> 

**Prompt 2 (Fokus pada UI / Routing):**

> "[ "Buatkan tampilan card dashboard santri sederhana dengan warna biru dan tombol tambah kurang" ]"
> 

**Hasil Evaluasi Prompt:***Apakah AI langsung memberikan kode yang benar? Atau kamu harus mengoreksi prompt tersebut? Jelaskan.*

> [ AI membantu memberikan struktur dasar aplikasi dan logika state menggunakan .map() untuk update data. Namun saya tetap melakukan penyesuaian pada styling dan logika agar tampilannya lebih rapi dan mudah dipahami. ]
> 

---

## ðŸ› 3. Log Problem Solving

*Programmer sejati belajar dari error warna merah. Ceritakan minimal 1 masalah/bug paling menantang yang kamu temui selama satu pekan ini.*

- **Deskripsi Error / Bug:** *Contoh: Data pesan di form kontak hilang saat halaman di-refresh.*
    
    > [ Jumlah juz tidak berubah ketika tombol tambah atau kurang ditekan.Awalnya state tidak ter-update karena saya belum memahami cara update object di dalam array React state. ]
    > 
- **Langkah Investigasi:** *Bagaimana cara kamu mencari tahu letak kesalahannya? (Apakah pakai console.log?)*
    
    > [ Saya menggunakan console.log() untuk melihat apakah fungsi tombol berjalan dan mengecek isi state setelah tombol ditekan. ]
    > 
- **Kolaborasi dengan AI:** *Bagaimana kamu mengarahkan AI untuk membantu mencari solusi?*
    
    > [ Saya meminta AI memberikan contoh cara update data array object menggunakan .map() dan useState di React. ]
    > 
- **Solusi Akhir:** *Jelaskan secara singkat logika pemecahan masalahnya (jangan sekadar copy-paste kode).*
    
    > [ Saya menggunakan .map() untuk mencari data berdasarkan id, lalu menggunakan spread operator (...item) agar data lama tetap tersimpan dan hanya nilai juz yang berubah. Setelah itu state di-update menggunakan setSantri(). ]
    > 

---

## ðŸŽ¯ 4. Refleksi Pribadi

*Setelah 1 pekan mengerjakan proyek ini dengan metode Vibecoding, pelajaran berharga apa yang kamu dapatkan tentang peran manusia sebagai 'Arsitek' dibandingkan AI sebagai 'Asisten Pengetik'?*

> [ Stelah mengerjakan project ini, saya belajar bahwa React mempermudah pengelolaan data dinamis menggunakan state. Saya juga memahami cara update data object di dalam array menggunakan .map().

AI membantu mempercepat proses penulisan kode dan memberikan contoh solusi, tetapi manusia tetap harus memahami logika program agar bisa memperbaiki error dan menyesuaikan fitur sesuai kebutuhan aplikasi. ]
>