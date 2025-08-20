/**
 * Fungsi untuk menampilkan salam ke terminal
 * Author: Riskaan
 * Version: 1.0
 * Date: 12 Agustus 2025
 */

function tampilkanSalam() {
    // Menyimpan pesan salam
    const pesan = "Halo! Selamat datang di dunia Node.js";

    // Menampilkan pesan ke terminal
    console.log(pesan);
}

// Mengekspor fungsi agar bisa digunakan di file lain
module.exports = tampilkanSalam;