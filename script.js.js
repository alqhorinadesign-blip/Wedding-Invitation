document.addEventListener("DOMContentLoaded", () => {
    AOS.init();
    
    // Injeksi Data dari Config
    document.getElementById('couple-name-header').innerText = `${CONFIG.nama_pria} & ${CONFIG.nama_wanita}`;
    document.getElementById('pria-full').innerText = CONFIG.pria_lengkap;
    document.getElementById('wanita-full').innerText = CONFIG.wanita_lengkap;
    document.getElementById('ortu-pria').innerText = CONFIG.ortu_pria;
    document.getElementById('ortu-wanita').innerText = CONFIG.ortu_wanita;
    document.getElementById('tgl-resepsi').innerText = CONFIG.tgl_resepsi_cetak;
    document.getElementById('jam-akad').innerText = CONFIG.jam_akad;
    document.getElementById('jam-resepsi').innerText = CONFIG.jam_resepsi;
    document.getElementById('alamat').innerText = CONFIG.lokasi_alamat;
    document.getElementById('maps').src = CONFIG.google_maps_embed;
    document.querySelector('#bgm source').src = CONFIG.musik_url;

    const urlParams = new URLSearchParams(window.location.search);
    document.getElementById('guest-name').innerText = urlParams.get('to') || "Tamu Undangan";

    // Render Rekening
    const rekContainer = document.getElementById('rekening-container');
    CONFIG.rekening.forEach(rek => {
        rekContainer.innerHTML += `
            <div class="rekening-card">
                <p><strong>${rek.bank}</strong></p>
                <p>${rek.nomor}</p>
                <p>a.n ${rek.atas_nama}</p>
                <button onclick="copyText('${rek.nomor}')" class="btn-gold" style="padding:5px 15px; font-size:0.8rem">Salin No. Rekening</button>
            </div>`;
    });
});

function openInvitation() {
    document.getElementById('cover').style.display = 'none';
    document.getElementById('main-invitation').style.display = 'block';
    document.getElementById('bgm').play();
}

function toggleMusic() {
    const audio = document.getElementById('bgm');
    audio.paused ? audio.play() : audio.pause();
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => alert("Berhasil disalin!"));
}

document.getElementById('rsvp-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-rsvp');
    btn.disabled = true; btn.innerText = "Mengirim...";

    const data = {
        nama: document.getElementById('rsvp-nama').value,
        hadir: document.getElementById('rsvp-hadir').value,
        pesan: document.getElementById('rsvp-pesan').value
    };

    fetch(CONFIG.url_webhook, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(data)
    }).then(() => {
        alert("Konfirmasi terkirim!");
        this.reset();
        btn.disabled = false; btn.innerText = "Kirim Konfirmasi";
    }).catch(() => {
        alert("Gagal mengirim.");
        btn.disabled = false;
    });
});