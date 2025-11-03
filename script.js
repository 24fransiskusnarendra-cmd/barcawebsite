document.getElementById('lihat-produk').addEventListener('click', () => {
    document.getElementById('produk').scrollIntoView({ behavior: 'smooth' });
});

// Form submit alert sederhana
document.querySelector('form').addEventListener(), function(e) {
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah terkirim.');
    this.reset();
}