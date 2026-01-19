# Dokumentasi E-Commerce Lite

Proyek ini adalah aplikasi Product Dashboard sederhana yang dibangun menggunakan React dan TypeScript. Dokumentasi ini dibuat khusus untuk membantu pengembang pemula memahami bagaimana aplikasi ini bekerja dari awal hingga akhir.

---

### 1. Project Overview

**Apa itu aplikasi ini?**
E-Commerce Lite adalah platform manajemen katalog produk sederhana. Aplikasi ini memungkinkan pengguna untuk melihat daftar produk yang diambil dari API nyata, melihat detail produk, dan melakukan simulasi manajemen produk (CRUD) melalui dashboard admin.

**Masalah apa yang diselesaikan?**
Aplikasi ini mendemonstrasikan bagaimana mengelola data global (seperti daftar produk dan status login) secara efisien tanpa harus mengirim data secara manual ke setiap komponen (prop-drilling).

**Fitur utama secara ringkas:**
*   Katalog Produk: Menampilkan daftar produk dari API.
*   Detail Produk: Informasi lengkap untuk setiap barang.
*   Simulasi Login: Masuk sebagai Admin atau User biasa.
*   Admin Dashboard: Tambah, edit, dan hapus produk (simulasi).
*   Restricted Access: Halaman dashboard hanya bisa diakses oleh admin yang sudah login.

---

### 2. Tech Stack Explanation

*   **React**: Pustaka utama untuk membangun antarmuka (UI) berbasis komponen yang interaktif.
*   **TypeScript**: Memberikan "aturan" pada kode kita agar lebih aman dari error pengetikan (typo) dan memudahkan pengembangan.
*   **React Router DOM v6**: Digunakan untuk navigasi antar halaman tanpa perlu memuat ulang seluruh website (SPA).
*   **Context API**: Tempat penyimpanan data pusat agar bisa diakses oleh komponen mana saja dengan mudah.
*   **Custom Hooks**: Cara kita memisahkan logika yang rumit dari tampilan agar kode lebih rapi dan bisa digunakan kembali.

---

### 3. Application Flow (Big Picture)

**Alur Aplikasi:**
1.  User membuka web dan langsung diarahkan ke halaman **Products**.
2.  Aplikasi mengambil data produk dari API di latar belakang.
3.  User bisa mengklik salah satu produk untuk melihat detailnya di halaman **Product Detail**.
4.  User bisa pergi ke halaman **Login**:
    *   Gunakan `admin` / `admin` untuk akses penuh (Admin).
    *   Gunakan username lain untuk akses terbatas (User biasa).
5.  Jika login sebagai Admin, menu **Dashboard** akan muncul di Navbar. Di sini, Admin bisa menambah, mengedit, atau menghapus produk.

**Perbedaan User biasa vs Admin:**
*   **User**: Hanya bisa melihat produk dan menambah ke keranjang (simulasi).
*   **Admin**: Bisa melihat produk, menambah produk baru, mengedit data yang ada, dan menghapus produk.

---

### 4. Folder & File Structure

*   `src/contexts/`: Berisi "Gudang Data" global.
    *   `AuthContext.tsx`: Mengelola siapa yang sedang login.
    *   `ProductContext.tsx`: Mengelola daftar produk dan fungsi edit/hapus.
*   `src/hooks/`: Berisi "Alat Bantu" untuk mengambil data dari Context.
    *   `useAuth.ts` & `useProducts.ts`: Memudahkan komponen untuk bicara dengan Context.
*   `src/pages/`: Berisi tampilan halaman utama.
    *   `Products.tsx`, `Dashboard.tsx`, dll.
*   `src/components/`: Berisi potongan UI kecil yang bisa dipakai berulang kali.
    *   `ProductCard.tsx` (kartu produk), `ProductForm.tsx` (formulir input).

---

### 5. Core Concepts Explained

**Context API**
*Ini fungsinya apa?* Tempat menyimpan data yang "penting bagi semua orang", seperti status login.
*Kenapa dibuat seperti ini?* Agar kita tidak perlu mengoper data lewat banyak komponen (prop-drilling).

**Custom Hooks**
*Ini fungsinya apa?* Fungsi buatan sendiri yang membungkus logika tertentu.
*Bagaimana data mengalir?* Hook memanggil Context, lalu mengembalikan data yang dibutuhkan langsung ke komponen.

**Private Route**
*Ini fungsinya apa?* Satpam digital. Jika user belum login tapi ingin masuk ke Dashboard, mereka akan ditendang kembali ke Login.

**Error Boundary**
*Ini fungsinya apa?* Penyelamat saat kode error. Jika ada satu bagian yang rusak, seluruh aplikasi tidak akan putih polos/mati, melainkan menampilkan pesan error yang ramah.

**useMemo & useCallback**
*Ini fungsinya apa?* "Pengingat" otomatis. React tidak akan menghitung ulang hal yang sama berkali-kali jika datanya tidak berubah, sehingga aplikasi terasa lebih cepat.

---

### 6. File-by-File Explanation

*   **App.tsx**: Jantung aplikasi. Di sini kita mengatur rute (routing) dan membungkus aplikasi dengan Provider agar data global bisa mengalir.
*   **AuthContext.tsx**: Mengelola status login. Di dalamnya ada fungsi `login` (simulasi pengecekan username) dan `logout`.
*   **ProductContext.tsx**: Mengambil data produk dari `fakestoreapi.com` saat aplikasi pertama kali dibuka. Juga menyediakan fungsi untuk menambah/menghapus produk dari daftar sementara.
*   **useAuth.ts / useProducts.ts**: Hook sederhana yang memastikan kita bisa memakai data Context dengan aman dan mudah.
*   **Pages (Products, ProductDetail, Dashboard, Login)**: Masing-masing mewakili satu layar penuh. Mereka mengambil data dari hook dan menampilkannya memakai komponen.
*   **Components (ProductCard, ProductForm, ErrorBoundary)**: Potongan kecil UI. `ProductForm` misalnya, digunakan baik di halaman Dashboard maupun Product Detail untuk mengedit data.

---

### 7. Data Flow Explanation

**Alur Data Produk:**
1.  **API**: Data diambil dari internet.
2.  **ProductContext**: Data disimpan di state pusat.
3.  **useProducts Hook**: Komponen memanggil hook ini untuk minta data.
4.  **Page (Products)**: Menerima daftar produk dan melakukan `map` untuk menampilkannya.
5.  **Component (ProductCard)**: Menerima satu data produk dan menampilkan fotonya.

**Alur Login:**
1.  User ketik username di **Login Page**.
2.  Halaman memanggil fungsi `login` dari **AuthContext**.
3.  Status `user` di update, **PrivateRoute** sekarang mengizinkan akses ke Dashboard.

---

### 8. Error Handling & Performance

**Kenapa perlu Error Boundary?**
Agar pengalaman user tidak hancur saat terjadi error tak terduga (misal API mati). User tetap bisa melihat navigasi dan mencoba lagi dengan tombol "Retry".

**Performa (useMemo & useCallback):**
*   `useMemo` dipakai untuk memfilter produk di Dashboard. Kita tidak ingin React memfilter ulang ribuan produk setiap kali user cuma mengetik satu huruf jika tidak perlu.
*   `useCallback` dipakai pada fungsi-fungsi tombol (seperti `handleDelete`). Ini mencegah komponen "anak" merender ulang tanpa alasan, menjaga aplikasi tetap ringan.

---

### 9. How to Run the Project

1.  Pastikan sudah menginstall Node.js di komputer.
2.  Buka terminal/command prompt di folder project.
3.  Jalankan perintah untuk install bahan-bahan:
    ```bash
    npm install
    ```
4.  Jalankan aplikasi dalam mode pengembangan:
    ```bash
    npm run dev
    ```
5.  Buka alamat yang muncul di terminal (biasanya `localhost:5173`).

---

### 10. Learning Summary

**Apa saja yang dipelajari?**
*   Cara mengatur rute navigasi yang aman (Private Routes).
*   Cara mengelola state global tanpa ribet menggunakan Context + Hooks.
*   Cara memisahkan logika bisnis (logic) dari tampilan (UI).
*   Cara menggunakan TypeScript untuk menghindari error umum.

**Next Step yang disarankan:**
*   Coba tambahkan fitur "Search" atau "Filter" berdasarkan kategori.
*   Sambungkan ke API sungguhan menggunakan database (seperti Firebase atau Supabase).
*   Tambahkan fitur keranjang belanja (Cart) yang persisten (tidak hilang saat refresh).
