function beli(namaProduk) {
    alert("Produk " + namaProduk + " berhasil ditambahkan ke keranjang 🛒");
}
const produk = [
    {
        nama: "Carrier Gunung",
        harga: "Rp 750.000"
    },
    {
        nama: "Tenda Camping",
        harga: "Rp 1.200.000"
    },
    {
        nama: "Fly sheet",
        harga: "Rp 50.000"
    }
];

const produkList = document.getElementById("produk-list");

produk.forEach(item => {
    produkList.innerHTML += `
        <div class="card">
            <h3>${item.nama}</h3>
            <p>${item.harga}</p>
            <button>Beli</button>
        </div>
    `;
});

