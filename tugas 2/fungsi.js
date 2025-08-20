// fungsi untuk mengitung luas persegi
function hitungluas (sisi) {
    return sisi * sisi;
}
// fungsi utama untuk menampilkan hasil
function tampilkanpersegi(sisi) {
    console.log("=============== persegi ===============");
    console.log("sisi: ", sisi);
    console.log("luaspesegi: ", hitungluas(sisi));
    console.log("=======================================");
}
// pemanggilan fungsi
tampilkanpersegi(5);
tampilkanpersegi(23); 
