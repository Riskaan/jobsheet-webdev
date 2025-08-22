// Langkah 1: Membuat Class Pelanggan
class Pelanggan {
    constructor(nama, umur) {
    // Menyimpan nilai nama dan umur tanpa validasi awal di constructor.
    this.nama = nama;
    this.umur = umur;
  }
  // Langkah 2: Membuat Method prosesData() dengan try...catch
  prosesData() {
    try {
      // Validasi 1: Nama harus berupa string dan tidak boleh kosong.
      if (typeof this.nama !== 'string' || this.nama.trim().length === 0) {
        // Jika validasi gagal, lemparkan error.
        throw new Error("Kesalahan: Nama harus berupa string dan tidak boleh kosong");
      }

      // Validasi 2: Umur harus berupa angka dan lebih dari 0.
      if (typeof this.umur !== 'number' || this.umur <= 0) {
        // Jika validasi gagal, lemparkan error.
        throw new Error("Kesalahan: Umur harus berupa angka dan lebih dari 0");
      }

      // Jika semua validasi berhasil, tampilkan data pelanggan.
      console.log(`Pelanggan: ${this.nama}, umur ${this.umur} tahun`);

    } catch (error) {
      // Menangkap error yang dilempar dan menampilkan pesannya di konsol.
      // Ini memastikan program tidak crash.
      console.log(error.message);
    }
  }
}  

  // Langkah 3: Membuat Beberapa Objek untuk Pengujian

// 1. Tes dengan data yang valid 
const pelangganValid = new Pelanggan("Alice", 30);
pelangganValid.prosesData(); // Output sukses

// 2. Tes dengan nama kosong (tidak valid) 
const pelangganNamaKosong = new Pelanggan(" ", 25);
pelangganNamaKosong.prosesData(); // Output error nama
