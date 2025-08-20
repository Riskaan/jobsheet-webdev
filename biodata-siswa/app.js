const tampilkanBiodata = require("./logic/tampilkanBiodata")
const info=require("./config/aplikasi")

tampilkanBiodata()

console.log ("==== Info Aplikasi ====")
console.log ("versi:", info.APP_VERSION)
console.log ("Penanggung Jawab:", info.AUTHOR)