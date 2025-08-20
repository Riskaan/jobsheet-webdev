//dataFilm.js

const fs = require("fs");

const teks=fs.readFileSync("film.json")
const data=JSON.parse(teks)

console.log("data awal: ",data);

data.push({judul:"film baru", tahun:2025, gendre:"komedi"})

fs.writeFileSync("film.json",  JSON.stringify(data, null, 2))

console.log("daftar film");
let no = 1
for(let i = 0; i< data.length; i++) {
    console.log (no+ ". " + data[i].judul +" ("+ data[i].tahun+") " +"- "+ data[i].gendre)
    no++
}
