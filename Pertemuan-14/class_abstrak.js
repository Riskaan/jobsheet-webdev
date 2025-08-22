// File ini bertindak sebagai "interface" atau class abstrak
export default class Kendaraan {
  constructor() {
    // Mencegah Kendaraan diinstansiasi secara langsung
    if (this.constructor === Kendaraan) {
      throw new Error("Tidak dapat menginstansiasi kelas abstrak Kendaraan secara langsung.");
    }
  }

  // Metode ini wajib di-override oleh class turunan
  start() {
    throw new Error("Metode 'start()' harus diimplementasikan.");
  }

  // Metode ini wajib di-override oleh class turunan
  stop() {
    throw new Error("Metode 'stop()' harus diimplementasikan.");
  }

  // Metode ini wajib di-override oleh class turunan
  info() {
    throw new Error("Metode 'info()' harus diimplementasikan.");
  }
}
