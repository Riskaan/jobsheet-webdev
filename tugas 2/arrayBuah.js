let buah= []
buah.push('apel','mangga', 'jeruk', 'semangka', 'pisang', 'anggur', 'nanas');
console.log(buah);

buah.sort();
console.log(buah);

for (let i =0; i < buah.length; i++) {
    console.log("Buah ke-" + (i+1) + ": " + buah[i]);
}