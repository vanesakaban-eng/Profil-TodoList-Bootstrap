const inputTugas = document.getElementById('inputTugas');
const tombolTambah = document.getElementById('tombolTambah');
const daftarTugas = document.getElementById('daftarTugas');

tombolTambah.addEventListener('click', function() {
    const teksTugas = inputTugas.value;

    if (teksTugas === "") {
        alert("Ketik tugasnya dulu ya!");
        return; 
    }

    const liBaru = document.createElement('li');
    liBaru.innerText = teksTugas;
    
    // --- KODE BARU BOOTSTRAP ---
    // Kita tambahkan kelas bawaan Bootstrap agar list-nya langsung aesthetic
    liBaru.className = "list-group-item list-group-item-action d-flex justify-content-between align-items-center";
    // ----------------------------

    liBaru.addEventListener('click', function() {
        liBaru.remove();
    });

    daftarTugas.appendChild(liBaru);
    inputTugas.value = "";
});

inputTugas.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        tombolTambah.click();
    }
});
// 1. Ambil jam saat ini dari laptop/komputer
const jam = new Date().getHours(); 
const elemenSapaan = document.getElementById('sapaanWaktu');
let teksSapaan = "";

// 2. Logika Kondisi (If / Else) untuk menentukan sapaan
if (jam >= 5 && jam < 11) {
    teksSapaan = "Selamat Pagi, Vanesia! Semangat memulai hari! 🌅";
} else if (jam >= 11 && jam < 15) {
    teksSapaan = "Selamat Siang, Vanesia! Jangan lupa istirahat siang ya! ☀️";
} else if (jam >= 15 && jam < 18) {
    teksSapaan = "Selamat Sore, Vanesia! Waktunya bersantai sejenak. ☕";
} else {
    teksSapaan = "Selamat Malam, Vanesia! Istirahat yang cukup untuk besok. 🌙";
}

// 3. Masukkan teks sapaan ke dalam HTML agar muncul di layarx  
elemenSapaan.innerText = teksSapaan;

// 1. Cari tombol berdasarkan ID yang sudah kita buat di HTML
const tombol = document.getElementById('tombolSapa');

// 2. Berikan instruksi apa yang harus dilakukan jika tombol diklik
tombol.addEventListener('click', function() {
    alert('Halo! Terima kasih sudah berkunjung ke web portofolio pertama saya. Semangat belajar coding!');
});