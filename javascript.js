let autoIncrement = 1;
let productArray = [];
let currentEditIndex = -1; // Menyimpan indeks produk yang sedang diedit (-1 berarti tidak ada edit)

function saveForm() {
  const KodeProduk = currentEditIndex === -1 ? "MD-0" + autoIncrement : productArray[currentEditIndex].KodeProduk;
  const Namaproduk = document.getElementById("Namaproduk").value;
  const Produk = document.getElementById("Produk").value;
  const Satuan = document.getElementById("Satuan").value;
  const Kategori = document.getElementById("Kategori").value;
  const Stockbarang = document.getElementById("Stockbarang").value;
  const URLGambar = document.getElementById("URLGambar").value;

  // Validasi input
  if (!Namaproduk || !Produk || !Satuan || !Kategori || !Stockbarang || !URLGambar) {
    alert("Please fill in all fields.");
    return; // Stop the function if validation fails
  }

  if (currentEditIndex === -1) {
    // Menambahkan produk baru
    productArray.push({
      KodeProduk,
      Namaproduk,
      Produk,
      Satuan,
      Kategori,
      Stockbarang,
      URLGambar,
    });
    autoIncrement++;
  } else {
    // Mengedit produk yang sudah ada
    productArray[currentEditIndex] = {
      KodeProduk,
      Namaproduk,
      Produk,
      Satuan,
      Kategori,
      Stockbarang,
      URLGambar,
    };
    currentEditIndex = -1; // Reset indeks edit
  }

  renderTable();
  clearForm(); // Mengosongkan form setelah menyimpan
}

function renderTable() {
  const tablebody = document.getElementById("productTable").getElementsByTagName("tbody")[0];
  tablebody.innerHTML = "";

  productArray.forEach((product, index) => {
    const row = tablebody.insertRow();

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${product.KodeProduk}</td>
      <td>${product.Namaproduk}</td>
      <td>${product.Produk}</td>
      <td>${product.Satuan}</td>
      <td>${product.Kategori}</td>
      <td style="background-color: ${parseInt(product.Stockbarang) < 5 ? "" : "" };">${product.Stockbarang}</td>
      <td><img src="${product.URLGambar}" width="100" height="100"></td>
      <td>
        <button onclick="editProduct(${index})">Edit</button>
        <button onclick="deleteProduct(${index})">Delete</button>
      </td>`;
  });
}

function editProduct(index) {
  const product = productArray[index];
  document.getElementById("Namaproduk").value = product.Namaproduk;
  document.getElementById("Produk").value = product.Produk;
  document.getElementById("Satuan").value = product.Satuan;
  document.getElementById("Kategori").value = product.Kategori;
  document.getElementById("Stockbarang").value = product.Stockbarang;
  document.getElementById("URLGambar").value = product.URLGambar;

  currentEditIndex = index; // Set indeks produk yang sedang diedit
}

function deleteProduct(index) {
  const confirmation = confirm("Are you sure you want to delete this product?");
  if (confirmation) {
    productArray.splice(index, 1); // Menghapus produk dari array
    renderTable(); // Memperbarui tampilan tabel
  }
}

function clearForm() {
  // Mengosongkan form setelah menyimpan
  document.getElementById("Namaproduk").value = "";
  document.getElementById("Produk").value = "";
  document.getElementById("Satuan").value = "";
  document.getElementById("Kategori").value = "";
  document.getElementById("Stockbarang").value = "";
  document.getElementById("URLGambar").value = "";
  currentEditIndex = -1; // Reset indeks edit
}
