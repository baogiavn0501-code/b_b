// =====================
// 1) "DATABASE" local
const PRODUCTS_DB = [
  {
    id: 1,
    scientific_name: "Hemianthus callitrichoides 'Cuba'",
    name: "Trân châu Cuba",
    price: 25,
    category: "cay-thuy-sinh",
    growth: "Nhanh",
    difficulty: "Trung bình",
    description: "Hemianthus Cuba là cây tiền cảnh nhỏ, rất thích hợp cho nền xanh mướt trong hồ thủy sinh.",
    image: [
      "https://www.flowgrow.de/db/images/aquaticplants/info/hemianthus-callitrichoides-cuba-4f7a010fdfe00.jpg"
    ]
  },
  {
    id: 2,
    scientific_name: "Staurogyne repens",
    name: "Staurogyne Repens",
    price: 22,
    category: "cay-thuy-sinh",
    growth: "Trung bình",
    difficulty: "Dễ",
    description: "Staurogyne Repens là cây tiền cảnh phổ biến, lá xanh đậm, thích nghi tốt trong hồ thủy sinh.",
    image: [
      "https://www.flowgrow.de/db/images/aquaticplants/info/staurogyne-repens-4f7a02be33cf5.jpg"
    ]
  },
  {
    id: 3,
    scientific_name: "Hygrophila pinnatifida",
    name: "Liểu răng cưa",
    price: 28,
    category: "cay-thuy-sinh",
    growth: "Nhanh",
    difficulty: "Trung bình",
    description: "Hygrophila Pinnatifida là cây trung cảnh có lá độc đáo, thích hợp làm điểm nhấn.",
    image: [
      "https://www.flowgrow.de/db/images/aquaticplants/info/hygrophila-pinnatifida-4f7a034dade36.jpg"
    ]
  },
  {
    id: 4,
    scientific_name: "Hydrocotyle cf. tripartita",
    name: "Rau Má Hương",
    price: 18,
    category: "cay-thuy-sinh",
    growth: "Trung bình",
    difficulty: "Dễ",
    description: "Hydrocotyle cf. tripartita là cây bò nền đẹp, lá nhỏ, xanh tươi.",
    image: [
      "https://www.flowgrow.de/db/images/aquaticplants/info/hydrocotyle-cf-tripartita-4f7a03d62a8fb.jpg"
    ]
  }
];

// =====================
// 2) "fetch" giả lập

function apiFetch(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // GET /products
        if (url === "/products") {
          return resolve({ json: async () => PRODUCTS_DB });
        }

        // GET /products/:id
        const match = url.match(/^\/products\/(\d+)$/);
        if (match) {
          const id = Number(match[1]);
          const product = PRODUCTS_DB.find(p => p.id === id);
          if (!product) return reject(new Error("Not found"));
          return resolve({ json: async () => product });
        }

        reject(new Error("Endpoint not found"));
      } catch (e) {
        reject(e);
      }
    }, 300); // giả lập delay mạng (tải API)
  });
}

// =====================
// 3) Code chạy load product như bài trước

async function loadProducts() {
  try {
    const response = await apiFetch("/products");
    const products = await response.json();

    console.log("Dữ liệu lấy được:", products);
    renderProductLists(products);
  } catch (error) {
    console.error("Lỗi khi gọi API", error);
    document.getElementById("product-list").innerHTML =
      `<p style="color:red">Không tải được.</p>`;
  }
}

function renderProductLists(products) {
  const listDiv = document.getElementById("product-list");
  listDiv.innerHTML = "";

  products.forEach(product => {
    const {
      id,
      name,
      scientific_name,
      image,
      difficulty = "Đang cập nhật",
      growth = "Đang cập nhật"
    } = product;

    const card = document.createElement("div");
    card.className = "wiki-row";

    card.innerHTML = `
      <h3 class="plant-name">${name}</h3>

      <div class="wiki-row-content">
        <img src="${image}" alt="${name}">

        <div class="wiki-info">
          <p class="scientific">${scientific_name}</p>
          <p><b>Độ khó:</b> ${difficulty}</p>
          <p><b>Phát triển:</b> ${growth}</p>

          <button onclick="showDetail(${id})">
            Xem chi tiết
          </button>
        </div>
      </div>
    `;

    listDiv.appendChild(card);
  });
}
// =====================

async function showDetail(id) {
  const detailDiv = document.getElementById("product-detail");
  detailDiv.innerHTML = "<p>Đang tải chi tiết...</p>";

  try {
    const response = await apiFetch(`/products/${id}`);
    const product = await response.json();

    const { name, price, description, category, image, scientific_name } = product;
    const mainImage = Array.isArray(image) ? image[0] : image;

    detailDiv.innerHTML = `
        <div class="wiki-detail">
            <div class="wiki-detail-img">
            <img src="${mainImage}" alt="${name}">
            </div>

            <div class="wiki-detail-info">
            <h2>${name}</h2>
            <p class="scientific">${scientific_name}</p>
            <p><b>Loại:</b> ${category}</p>
            <p>${description || "Đang cập nhật mô tả..."}</p>
            <button onclick="closeDetail()">CLOSE</button>
            </div>
        </div>
    `;

  } catch (err) {
    detailDiv.innerHTML = "<p style='color:red'>Không tải được chi tiết.</p>";
  }
}

function closeDetail() {
  const detailDiv = document.getElementById("product-detail");
  detailDiv.innerHTML = "";
}

// chạy
loadProducts();
