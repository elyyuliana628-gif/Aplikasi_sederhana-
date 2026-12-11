
const formDaftar = document.getElementById("daftar");
const formLogin = document.getElementById("login");
const home = document.getElementById("home");

let akun = JSON.parse(localStorage.getItem("akun")) || null;

// Menu daftar
function tampilDaftar() {
    formDaftar.classList.remove("hidden");
    formLogin.classList.add("hidden");
}

// Menu login
function tampilLogin() {
    formDaftar.classList.add("hidden");
    formLogin.classList.remove("hidden");
}

// Fungsi daftar
function daftar() {
    let nama = document.getElementById("nama").value;
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (!nama || !user || !pass) {
        alert("Isi semua data!");
        return;
    }

    akun = { nama, user, pass };

    localStorage.setItem("akun", JSON.stringify(akun));

    alert("Pendaftaran berhasil!");
    tampilLogin();
}

// Fungsi login
function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (akun && u === akun.user && p === akun.pass) {
        formLogin.classList.add("hidden");
        home.classList.remove("hidden");

        document.getElementById("salam").innerHTML =
            "Selamat datang, " + akun.nama;
    } else {
        alert("Username atau password salah!");
    }
}

// Fungsi pemesanan
function pesan(nama, harga) {
    localStorage.setItem("pesanan", nama + " - Rp" + harga);

    document.getElementById("hasil").innerHTML =
        localStorage.getItem("pesanan");

    alert("Pesanan berhasil disimpan!");
}

// Fungsi logout
function logout() {
    home.classList.add("hidden");
    tampilLogin();
}

// Memeriksa akun
if (akun) {
    tampilLogin();
}
