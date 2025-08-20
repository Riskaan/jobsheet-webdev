//arrayAsosiatif.js

//membuat objek tinggi dengan data nama dan tinggi
let tinggi = {
    "Rosee" : 178,
    "Magnolia" : 153,
    "Daisy" : 165,
    "Jasmine" : 161,
    "Violet" : 159
};

//menampilkan data menggunakan pengulangan for...in
for (let nama in tinggi) {
    console.log( nama + ", Memiliki Tinggi " + tinggi[nama] + " cm");
}

