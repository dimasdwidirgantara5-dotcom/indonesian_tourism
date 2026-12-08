// ===== DATA (harga dan alamat bersifat contoh; sesuaikan dengan data terbaru) =====
const budaya = [
  { ikon: "🔥", nama: "Tari Kecak", daerah: "Bali", info: "Puluhan penari duduk melingkar dan menyerukan \"cak\" bersahut-sahutan, membawakan kisah Ramayana tanpa alat musik." },
  { ikon: "🙌", nama: "Tari Saman", daerah: "Aceh (Suku Gayo)", info: "Tarian dengan tepukan dan gerak tangan yang serempak. Sudah diakui UNESCO sebagai warisan budaya tak benda." },
  { ikon: "🏠", nama: "Upacara Rambu Solo'", daerah: "Tana Toraja, Sulawesi Selatan", info: "Upacara pemakaman adat Toraja yang megah, lengkap dengan tongkonan, kerbau persembahan, dan tarian adat." },
  { ikon: "🎭", nama: "Wayang Kulit", daerah: "Jawa", info: "Pertunjukan bayangan boneka kulit yang dimainkan dalang diiringi gamelan semalam suntuk." },
  { ikon: "🪨", nama: "Lompat Batu", daerah: "Nias, Sumatera Utara", info: "Tradisi pemuda melompati susunan batu setinggi sekitar 2 meter sebagai tanda kedewasaan." }
];

const wisata = [
  { id: "borobudur", ikon: "🛕", nama: "Candi Borobudur", lokasi: "Magelang, Jawa Tengah", harga: 450000, info: "Candi Buddha terbesar di dunia, terbaik dikunjungi saat matahari terbit." },
  { id: "bromo", ikon: "🌋", nama: "Gunung Bromo", lokasi: "Probolinggo, Jawa Timur", harga: 550000, info: "Lautan pasir dan kawah aktif dengan pemandangan sunrise dari Penanjakan." },
  { id: "rajaampat", ikon: "🐠", nama: "Raja Ampat", lokasi: "Papua Barat Daya", harga: 3500000, info: "Surga menyelam dengan keanekaragaman laut yang sangat tinggi." },
  { id: "komodo", ikon: "🦎", nama: "Pulau Komodo", lokasi: "Labuan Bajo, NTT", harga: 1800000, info: "Habitat asli komodo, ditambah Pink Beach dan spot snorkeling." },
  { id: "toba", ikon: "🏞️", nama: "Danau Toba", lokasi: "Sumatera Utara", harga: 650000, info: "Danau vulkanik terbesar di dunia dengan Pulau Samosir dan budaya Batak." },
  { id: "ubud", ikon: "🌾", nama: "Ubud & Tegalalang", lokasi: "Gianyar, Bali", harga: 400000, info: "Sawah terasering, galeri seni, dan pertunjukan tari tradisional." }
];

const hotel = [
  { id: "kempinski", nama: "Hotel Indonesia Kempinski", kota: "Jakarta", bintang: 5, harga: 2800000, alamat: "Jl. M.H. Thamrin No. 1, Jakarta Pusat", fasilitas: ["Wi-Fi", "Kolam renang", "Spa", "Sarapan", "Antar-jemput bandara"] },
  { id: "tentrem", nama: "Hotel Tentrem", kota: "Yogyakarta", bintang: 5, harga: 1500000, alamat: "Jl. P. Mangkubumi No. 72A, Yogyakarta", fasilitas: ["Wi-Fi", "Kolam renang", "Spa", "Sarapan", "Restoran"] },
  { id: "mulia", nama: "The Mulia Resort", kota: "Nusa Dua, Bali", bintang: 5, harga: 4500000, alamat: "Jl. Raya Nusa Dua Selatan, Benoa, Kuta Selatan, Bali", fasilitas: ["Wi-Fi", "Pantai pribadi", "Spa", "Sarapan", "Kids club"] },
  { id: "santika", nama: "Hotel Santika Premiere", kota: "Malang", bintang: 4, harga: 850000, alamat: "Jl. Letjen S. Parman No. 1, Malang, Jawa Timur", fasilitas: ["Wi-Fi", "Kolam renang", "Sarapan", "Parkir gratis"] }
];

const PAJAK = 0.1;
const rupiah = n => "Rp " + Math.round(n).toLocaleString("id-ID");
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);

// ===== TAMPILAN =====
function tampilkanKonten() {
  $("daftar-budaya").innerHTML = budaya.map(b => `
    <article class="card"><div class="ikon">${b.ikon}</div><h3>${b.nama}</h3>
    <p class="lokasi">${b.daerah}</p><p>${b.info}</p></article>`).join("");

  $("daftar-wisata").innerHTML = wisata.map(w => `
    <article class="card"><div class="ikon">${w.ikon}</div><h3>${w.nama}</h3>
    <p class="lokasi">${w.lokasi}</p><p>${w.info}</p>
    <p class="harga">${rupiah(w.harga)} / orang</p></article>`).join("");

  $("daftar-hotel").innerHTML = hotel.map(h => `
    <article class="card"><h3>${h.nama} ${"★".repeat(h.bintang)}</h3>
    <p class="lokasi">${h.kota} · ${h.alamat}</p>
    <ul class="fasilitas">${h.fasilitas.map(f => `<li>${f}</li>`).join("")}</ul>
    <p class="harga">${rupiah(h.harga)} / kamar / malam</p></article>`).join("");

  $("destinasi").innerHTML = '<option value="">Pilih destinasi</option>' +
    wisata.map(w => `<option value="${w.id}">${w.nama} (${rupiah(w.harga)})</option>`).join("");
  $("hotel").innerHTML = '<option value="">Pilih hotel</option>' +
    hotel.map(h => `<option value="${h.id}">${h.nama}, ${h.kota} (${rupiah(h.harga)})</option>`).join("");
}

// ===== FUNCTION TRANSAKSI =====
// Menghitung rincian biaya dari isi form
function hitungTransaksi() {
  const w = wisata.find(x => x.id === $("destinasi").value);
  const h = hotel.find(x => x.id === $("hotel").value);
  const orang = parseInt($("orang").value) || 0;
  const kamar = parseInt($("kamar").value) || 0;
  const malam = parseInt($("malam").value) || 0;
  const biayaWisata = w ? w.harga * orang : 0;
  const biayaHotel = h ? h.harga * kamar * malam : 0;
  const subtotal = biayaWisata + biayaHotel;
  const pajak = subtotal * PAJAK;
  return { w, h, orang, kamar, malam, biayaWisata, biayaHotel, subtotal, pajak, total: subtotal + pajak };
}

function perbaruiRingkasan() {
  const t = hitungTransaksi();
  $("ringkasan").innerHTML = `Paket wisata: <b>${rupiah(t.biayaWisata)}</b> · Hotel: <b>${rupiah(t.biayaHotel)}</b>
    · Pajak 10%: <b>${rupiah(t.pajak)}</b><br>Total bayar: <b>${rupiah(t.total)}</b>`;
}

// Memproses data transaksi: validasi, buat kode booking, simpan, tampilkan struk
function prosesTransaksi(e) {
  e.preventDefault();
  const t = hitungTransaksi();
  const nama = $("nama").value.trim();
  const email = $("email").value.trim();
  const tanggal = $("tanggal").value;
  const err = $("pesan-error");

  if (!nama || !email || !tanggal) return err.textContent = "Lengkapi nama, email, dan tanggal kunjungan.";
  if (!t.w || !t.h) return err.textContent = "Pilih destinasi dan hotel terlebih dahulu.";
  if (t.orang < 1 || t.kamar < 1 || t.malam < 1) return err.textContent = "Jumlah orang, kamar, dan malam minimal 1.";
  if (new Date(tanggal) < new Date(new Date().toDateString())) return err.textContent = "Tanggal kunjungan tidak boleh sebelum hari ini.";
  err.textContent = "";

  const data = {
    kode: "IDT-" + Date.now().toString().slice(-6),
    nama, email, tanggal, negara: $("negara").value.trim() || "-",
    destinasi: t.w.nama, hotel: t.h.nama, orang: t.orang, kamar: t.kamar, malam: t.malam,
    metode: $("metode").value, total: t.total
  };
  simpanRiwayat(data);
  tampilkanStruk(data, t);
  e.target.reset();
  perbaruiRingkasan();
}

function tampilkanStruk(d, t) {
  const el = $("struk");
  el.hidden = false;
  el.innerHTML = `<h3>Pemesanan berhasil · ${d.kode}</h3>
    <p>Terima kasih, <b>${esc(d.nama)}</b>. Bukti pemesanan dikirim ke ${esc(d.email)} (simulasi).</p>
    <table>
      <tr><td>Destinasi (${d.orang} orang)</td><td>${rupiah(t.biayaWisata)}</td></tr>
      <tr><td>${esc(d.hotel)} (${d.kamar} kamar × ${d.malam} malam)</td><td>${rupiah(t.biayaHotel)}</td></tr>
      <tr><td>Pajak 10%</td><td>${rupiah(t.pajak)}</td></tr>
      <tr><td><b>Total · ${esc(d.metode)}</b></td><td><b>${rupiah(d.total)}</b></td></tr>
    </table>`;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function simpanRiwayat(d) {
  try {
    const list = JSON.parse(localStorage.getItem("riwayat") || "[]");
    list.unshift(d);
    localStorage.setItem("riwayat", JSON.stringify(list.slice(0, 5)));
  } catch (_) { /* penyimpanan tidak tersedia */ }
  tampilkanRiwayat();
}

function tampilkanRiwayat() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("riwayat") || "[]"); } catch (_) {}
  $("riwayat").innerHTML = list.length
    ? "<b>Riwayat pemesanan terakhir</b><br>" + list.map(d => `${d.kode} · ${esc(d.destinasi)} · ${rupiah(d.total)}`).join("<br>")
    : "";
}

document.addEventListener("DOMContentLoaded", () => {
  tampilkanKonten();
  $("tanggal").min = new Date().toISOString().split("T")[0];
  ["destinasi", "hotel", "orang", "kamar", "malam"].forEach(id => $(id).addEventListener("input", perbaruiRingkasan));
  $("form-transaksi").addEventListener("submit", prosesTransaksi);
  perbaruiRingkasan();
  tampilkanRiwayat();
});
