let daftarBelanja = [];

daftarBelanja.push("beras", "Minyak", "gula");
console.log(daftarBelanja);

daftarBelanja.push("beras", "Minyak", "gula");
console.log(daftarBelanja);

daftarBelanja.splice(daftarBelanja.indexOf("Minyak"), 1);
console.log(daftarBelanja);

daftarBelanja.sort();
for(let i = 0; i < daftarBelanja.length; i++) {
    console.log((i=1)+" "+daftarBelanja[i]);
}