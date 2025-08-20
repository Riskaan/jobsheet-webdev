function keteranganLulus(tahun){
    let kondisi 
    if (tahun <2019){
        kondisi="Lulus Sebelum Covid"
    }else if (tahun >=2019 && tahun <=2021){
        kondisi="Lulus Saat Covid"
    }else if(tahun >2021){
        kondisi="Lulus Setelah Covid"
    }
    return kondisi
}

module.exports= keteranganLulus