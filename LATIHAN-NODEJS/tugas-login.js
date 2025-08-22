function verifikasiLogin(username, password){
    try{
        if(typeof username !=="string" || typeof password !== "string"){
            console.log("terjadi kesalahan: username dan password harus berupa teks");
        }else if (username === "admin" && password === "12345"){
            console.log("login berhasil")
        }else {
            console.log("username atau password salah");
        }
    } catch (error) {
        console.error("terjadi kesalahan:", error.message);
    }
}

verifikasiLogin("admin", "12345");
verifikasiLogin("user", "password");
verifikasiLogin(123, true);
