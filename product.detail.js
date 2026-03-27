// // =====================

// const PRODUCTS_DB = [
// ]
// =====================
// LẤY ID TỪ URL
function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

// =====================
// RENDER PRODUCT DETAIL
function renderProductDetail(product) {
  if (!product) {
    document.querySelector(".product-detail").innerHTML =
      "<h2>Không tìm thấy sản phẩm</h2>";
    return;
  }

  // Ảnh chính
  const mainImage = document.getElementById("product-image");
  mainImage.src = product.images[0];

  product.images.forEach(imgSrc => {
    const img = document.createElement("img");
    img.src = imgSrc;

    img.addEventListener("click", () => {
      mainImage.src = imgSrc;
    });

  });

  // Info
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-price").textContent =
    product.price + ".000 đ";

  document.querySelector(".meta b").textContent = product.id;
  document.querySelectorAll(".meta")[1].innerHTML =
    `Loại: <b>${product.category}</b>`;

  document.querySelector(".product-description p").textContent =
    product.description || "Đang cập nhật mô tả...";
}

// =====================
// INIT
document.addEventListener("DOMContentLoaded", () => {
  const productId = getProductIdFromURL();
  const product = PRODUCTS_DB.find(p => p.id === productId);
  renderProductDetail(product);
});

// =====================
