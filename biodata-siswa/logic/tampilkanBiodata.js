const siswa = require('../data/siswa')
const ketLulus=require('./logikaKatagori')

function tampilkanBiodata() {
    console.log("==== BIODATA SISWA ====")
    for(let i=0; i<siswa.length; i++){
        console.log("Nama               : ", siswa[i].nama)
        console.log("Umur               : ", siswa[i].umur)
        console.log("Asal               : ", siswa[i].asal)
        console.log("sekolah            : ", siswa[i].sekolah)
        console.log("tahun              : ", siswa[i].tahunLulus)
        console.log("Katagori Kondisi   : ", ketLulus(siswa[i].tahunLulus))
        console.log("");
    }
}

module.exports = tampilkanBiodata