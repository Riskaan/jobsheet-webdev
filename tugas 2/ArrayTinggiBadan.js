let siswa = [
    { nama : "Rosee", tinggi: 178 },
    { nama : "Magnolia", tinggi: 153 },
    { nama : "Daisy", tinggi: 165 },
    { nama : "Jasmine", tinggi: 161 },
    { nama : "Violet", tinggi: 159 }
];

 siswa.sort((a, b) => b.tinggi - a.tinggi);
 console.log(siswa);
// urutkan dari nilai tertinggi ke terendah

let urutan = siswa.sort ((a,b) => a.nama.localeCompare(b.nama));
console.log(urutan);

function cetak() {
    let urutan = siswa.sort ((a,b) => a.nama.localeCompare(b.nama));
    console.log("data tinggi badan yang diurutkan");
    for (let i=0; i < urutan.length; i++) {
        console.log(urutan[i].nama + ":" + urutan[i].tinggi + "cm");
    }
}
cetak();
