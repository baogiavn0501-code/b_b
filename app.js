// =====================
// 1) "DATABASE" local
const PRODUCTS_DB = [
  // CAY THỦY SINH
  {
    id: 1,
    scientific_name: "Rotala macranda \"Green\"",
    name: "Thanh Hồ Điệp",
    price: 20,
    stock: 0,
    isNew: true,
    isHot: false,
    category: "cay-thuy-sinh",
    description: "Một loại cây thủy sinh thuộc dòng Rotala với màu xanh tươi mát, chơi khỏe, đẹp, không cần CO2.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/detail/rotala-macrandra-green-4f7a0222a5300.jpg"
  },
  {
    id: 2,
    scientific_name: "Hygrophila polysperma \"Sunset\"",
    name: "Hồng Hồ Điệp Sunset",
    price: 25,
    stock: 0,
    isNew: true,
    isHot: true,
    category: "cay-thuy-sinh",
    description: "Cây thủy sinh dễ trồng, lá hồng cam nổi bật, không cần CO2.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/hygrophila-polysperma-sunset-rosanervig-4f7a01cbe8f94.jpg"
  },
  {
    id: 6,
    scientific_name: "Hydrocotyle cf. tripartita",
    name: "Rau Má Hương",
    price: 18,
    stock: 300,
    isNew: true,
    isHot: false,
    category: "cay-thuy-sinh",
    description: "Cây tiền cảnh bò nền rất đẹp, lá nhỏ, xanh sáng, thích hợp layout Iwagumi.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/hydrocotyle-cf-tripartita-4f7a03d62a8fb.jpg"
  },
  {
    id: 7,
    scientific_name: "Rotala wallichii",
    name: "Luân Thảo Lá Kim",
    price: 30,
    stock: 200,
    isNew: true,
    isHot: false,
    category: "cay-thuy-sinh",
    description: "Cây hậu cảnh lá mảnh, màu hồng tím đẹp, cần ánh sáng cao.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/rotala-wallichii-4f7a02289e2f5.jpg"
  },
  {
    id: 8,
    scientific_name: "Hygrophila difformis",
    name: "Thủy Cúc",
    price: 15,
    stock: 500,
    isNew: true,
    isHot: true,
    category: "cay-thuy-sinh",
    description: "Cây thủy sinh quốc dân, dễ trồng, lớn nhanh, lọc nước tốt.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/hygrophila-difformis-4f7a01c851ef7.jpg"
  },
  {
    id: 9,
    scientific_name: "Cabomba caroliniana",
    name: "Rong La Hán",
    price: 22,
    stock: 250,
    isNew: true,
    isHot: false,
    category: "cay-thuy-sinh",
    description: "Cây thân đốt lá mềm, tạo cảm giác bồng bềnh trong hồ.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/cabomba-caroliniana-var-caroliniana-4f7a014f37c6c.jpg"
  },
  {
    id: 10,
    scientific_name: "Alternanthera reineckii 'Rosaefolia'",
    name: "Hồng Liễu Lá Tròn",
    price: 28,
    stock: 180,
    category: "cay-thuy-sinh",
    isNew: true,
    isHot: false,
    description: "Cây thủy sinh màu đỏ hồng nổi bật, phù hợp làm điểm nhấn hồ.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/alternanthera-reineckii-rosaefolia-4f7a010d85904.jpg"
  },
  {
    id: 11,
    scientific_name: "Micranthemum umbrosum",
    name: "Dưa Hấu Thủy Sinh",
    price: 19,
    stock: 350,
    category: "cay-thuy-sinh",
    isNew: true,
    isHot: false,
    description: "Cây tiền cảnh nhỏ, lá tròn xanh, phù hợp hồ nano hoặc foreground.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/micranthemum-umbrosum-4f7a01f2d1364.jpg"
  },
  {
    id: 12,
    scientific_name: "Bacopa monnieri",
    name: "Rau Đắng Thủy Sinh",
    price: 23,
    stock: 280,
    category: "cay-thuy-sinh",
    isNew: true,
    isHot: false,
    description: "Cây thủy sinh dễ trồng, thân đứng, lá xanh mượt, phù hợp trung cảnh.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/bacopa-monnieri-513dd418e670e.jpg"
  },
  {
    id: 13,
    scientific_name: "Anubias barteri var. nana",
    name: "Ráy Nana",
    price: 35,
    stock: 220,
    category: "cay-thuy-sinh",
    isNew: true,
    isHot: false,
    description: "Cây thủy sinh cứng cáp, lá dày, rất dễ chăm, phù hợp hồ mọi loại.",
    image: "https://www.flowgrow.de/db/images/aquaticplants/info/anubias-barteri-var-nana-4f7a011c2bc01.jpg"
  },
  // CA CANH
  {
  id: 101,
  scientific_name: "Pterophyllum scalare",
  name: "Cá Ông Tiên",
  price: 20,
  stock: 220,
  category: "ca-canh",
  isNew: true,
  isHot: false,
  description: "Cá cảnh đẹp, dễ nuôi, thích hợp cho hồ cá cảnh cộng đồng.",
  image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-than-tien.jpg?v=1718436585603"
  },
  {
    id: 102,
    scientific_name: "Paracheirodon innesi",
    name: "Cá Neon",
    price: 12,
    stock: 500,
    category: "ca-canh",
    isNew: false,
    isHot: true,
    description: "Cá Neon nhỏ, màu xanh đỏ nổi bật, bơi theo đàn rất đẹp.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-neon.jpg?v=1718436184474"
  },
  {
    id: 103,
    scientific_name: "Pangasius hypophthalmus",
    name: "Cá Tỳ Bà Da Beo",
    price: 18,
    stock: 150,
    category: "ca-canh",
    isNew: false,
    isHot: false,
    description: "Cá dọn bể, ăn rêu và thức ăn thừa, giúp hồ luôn sạch.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-ty-ba-beo.jpg?v=1718436340869"
  },
  {
    id: 104,
    scientific_name: "Astronotus ocellatus",
    name: "Cá Tai Tượng Châu Phi",
    price: 45,
    stock: 80,
    category: "ca-canh",
    isNew: true,
    isHot: false,
    description: "Cá lớn, thông minh, màu sắc đẹp, phù hợp hồ lớn.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-tai-tuong-chau-phi.jpg?v=1718436358553"
  },
  {
    id: 105,
    scientific_name: "Trichogaster trichopterus",
    name: "Cá Hải Hồ",
    price: 16,
    stock: 260,
    category: "ca-canh",
    isNew: false,
    isHot: false,
    description: "Cá hiền, dễ nuôi, thích hợp cho hồ thủy sinh.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-hai-h.jpg?v=1718436413955"
  },
  {
    id: 105,
    scientific_name: "Chromobotia macracanthus",
    name: "Chuột Mỹ",
    price: 50,
    stock: 500,
    category: "ca-canh",
    isNew: false,
    isHot: false,
    description: "Cá dạn người, dễ nuôi, thích hợp cho hồ thủy sinh.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-chuot-an-cam.jpg?v=1718436376635"
  },
  // TEP CANH
  {
  id: 201,
  scientific_name: "Caridina cantonensis \"King Kong\"",
  name: "Tép King Kong",
  price: 120,
  stock: 50,
  isNew: true,
  isHot: false,
  category: "tep-canh",
  description: "Tép cảnh cao cấp màu đen tuyền, rất được ưa chuộng trong bể thủy sinh.",
  image: "https://tepcanhdep.com/wp-content/uploads/2023/01/tep-kingkong.jpg"
  },
  {
    id: 202,
    scientific_name: "Caridina cantonensis \"Galaxy\"",
    name: "Tép Galaxy",
    price: 150,
    stock: 40,
    isNew: true,
    isHot: true,
    category: "tep-canh",
    description: "Tép Galaxy với hoa văn sao độc đáo, độ hiếm cao, chơi rất đẹp.",
    image: "https://tepcanhdep.com/wp-content/uploads/2023/01/tep-galaxy.jpg"
  },
  {
    id: 203,
    scientific_name: "Neocaridina davidi \"Red Rili\"",
    name: "Tép Rili Đỏ",
    price: 60,
    stock: 100,
    isNew: false,
    isHot: false,
    category: "tep-canh",
    description: "Tép Rili Đỏ có thân trong xen kẽ màu đỏ nổi bật, dễ nuôi.",
    image: "https://tepbac.com/upload/images/2022/10/tep-rili-do_1664937482.jpg"
  },
  {
    id: 204,
    scientific_name: "Macrobrachium lanchesteri",
    name: "Tép Ma",
    price: 35,
    stock: 80,
    isNew: false,
    isHot: false,
    category: "tep-canh",
    description: "Tép trong suốt, thường được nuôi dọn rác và làm sạch bể.",
    image: "https://tepbac.com/upload/images/2022/10/tep-ma_1664937667.jpg"
  },
  {
    id: 205,
    scientific_name: "Neocaridina davidi \"Green Orange Eye\"",
    name: "Tép Xanh Mắt Cam",
    price: 90,
    stock: 60,
    isNew: true,
    isHot: false,
    category: "tep-canh",
    description: "Tép xanh với đôi mắt cam nổi bật, màu sắc lạ và rất cuốn.",
    image: "https://tepbac.com/upload/images/2022/10/tep-xanh-mat-cam_1664937721.jpg"
  },

  {
  id: 401,
  scientific_name: "External Canister Filter",
  name: "YEE Lọc Thác Treo 10W 15W",
  price: 120,
  stock: 15,
  isNew: true,
  isHot: false,
  category: "phu-kien",
  description: "Lọc thùng ngoài công suất mạnh, giúp nước trong và ổn định hệ vi sinh cho bể cá thủy sinh.",
  image: "https://product.hstatic.net/200000573099/product/1_49c006a59ea44ada89c125b1b62cc25d_grande.png"
  },
  {
    id: 402,
    scientific_name: "LED Aquarium Light",
    name: "Đèn LED Chihiros A Series",
    price: 180,
    stock: 8,
    isNew: true,
    isHot: true,
    category: "phu-kien",
    description: "Đèn LED chuyên cho bể thủy sinh, ánh sáng mạnh, giúp cây lên màu đẹp và phát triển khỏe.",
    image: "https://file.hstatic.net/200000573099/file/mo-ta-ufo-f8-1_573597875c8c4553b29f17c9391838d9_grande.png"
  },
  {
    id: 403,
    scientific_name: "CO2 Diffuser Glass",
    name: "Sủi CO2 Thủy Tinh",
    price: 25,
    stock: 40,
    isNew: false,
    isHot: false,
    category: "phu-kien",
    description: "Sủi CO2 bằng thủy tinh, giúp khuếch tán CO2 mịn và đều trong bể cá thủy sinh.",
    image: "https://file.hstatic.net/200000573099/file/vn-11134207-7r98o-lplo5npzy4kve7_8a612abe39094226b21c92db42922228_grande.jpg"
  },
  {
    id: 404,
    scientific_name: "Aquarium Driftwood",
    name: "Lũa Spider Tự Nhiên",
    price: 60,
    stock: 12,
    isNew: false,
    isHot: true,
    category: "phu-kien",
    description: "Lũa trang trí tự nhiên, tạo bố cục đẹp và nơi trú ẩn cho cá, tép trong bể.",
    image: "https://file.hstatic.net/200000573099/file/thiet_ke_chua_co_ten__100__92d2e96fdd684cf1b87c98cae8f41c76_grande.png"
  },
  {
    id: 405,
    scientific_name: "Aquarium Substrate Soil",
    name: "Nền ADA Amazonia",
    price: 95,
    stock: 20,
    isNew: true,
    isHot: false,
    category: "phu-kien",
    description: "Đất nền cao cấp cho bể thủy sinh, giàu dinh dưỡng, giúp cây phát triển mạnh và ổn định nước.",
    image: "https://file.hstatic.net/200000573099/file/phan-nen-thuy-sinh_024bbeac89994f029433aaaec53860a4_grande.png"
  },

  {
  id: 206,
  scientific_name: "Neocaridina davidi",
  name: "Tép Đỏ Cherry",
  price: 30,
  stock: 80,
  isNew: false,
  isHot: true,
  category: "tep-canh",
  description: "Tép đỏ cherry phổ biến nhất, dễ nuôi, sinh sản tốt, rất hợp hồ thủy sinh beginner.",
  image: "https://farm6.staticflickr.com/5507/11881346393_95fe2115fb_o.jpg"
  },
  {
    id: 207,
    scientific_name: "Neocaridina davidi",
    name: "Tép Vàng",
    price: 35,
    stock: 60,
    isNew: false,
    isHot: false,
    category: "tep-canh",
    description: "Tép vàng màu sắc tươi sáng, tạo điểm nhấn nổi bật trong hồ nền xanh.",
    image: "https://tepbac.com/upload/images/2022/10/tep-vang_1664938030.jpg"
  },
  {
    id: 208,
    scientific_name: "Neocaridina davidi",
    name: "Tép Amano",
    price: 55,
    stock: 30,
    isNew: true,
    isHot: false,
    category: "tep-canh",
    description: "Tép xanh dương có màu xanh đậm, hiếm hơn các dòng neocaridina thường.",
    image: "https://tepbac.com/upload/images/2022/10/tep-amano_1664937975.jpg"
  },
  
  {
    id: 1000,
    scientific_name: "Pangasius hypophthalmus",
    name: "Cá Tỳ Bà Da Beo",
    price: 18,
    stock: 150,
    category: "thuc-an",
    isNew: false,
    isHot: false,
    description: "Cá dọn bể, ăn rêu và thức ăn thừa, giúp hồ luôn sạch.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/519/158/files/ca-ty-ba-beo.jpg?v=1718436340869"
  },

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
function renderProductLists(products, elementId) {
  currentProducts = [...products];

  const listDiv = document.getElementById(elementId);
  if (!listDiv) return; // ✅ thêm dòng này
  listDiv.innerHTML = "";
  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    {
      // bình thường
      card.innerHTML = `
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.image}">
          <h3>${product.name}</h3>
          <p>${product.price}.000đ</p>
          <p>Còn: ${product.stock}x</p>
        </a>
      `;
    }

    listDiv.appendChild(card);
  });
}

function loadSections() {
  // Cây thủy sinh
  renderProductsByCategory("cay-thuy-sinh", "product-list");

  // Cá cảnh
  renderProductsByCategory("ca-canh", "fish-product-list");

  // Phụ kiện
  renderProductsByCategory("phu-kien", "accessory-product-list");

  // HOT
    renderProductLists(
    PRODUCTS_DB.filter(p => p.isHot),
    "hot-product-list"
  );

  // Tép cảnh
  renderProductsByCategory("tep-canh", "crab-product-list");

  // Thức ăn
  renderProductsByCategory("thuc-an", "food-product-list");

}

document.addEventListener("DOMContentLoaded", () => {
  loadSections(); // ← thêm vào đây
  const searchInput = document.getElementById("searchInput");
  const searchResult = document.getElementById("search-result");
  const searchTitle = document.getElementById("search-title");
  const homeSections = document.getElementById("home-sections");

  if (!searchInput) return;

  searchInput.addEventListener("input", e => {
    const keyword = e.target.value.trim().toLowerCase();

    // 🔁 CLEAR SEARCH → load lại home
    if (keyword === "") {
      searchResult.style.display = "none";
      searchTitle.style.display = "none";
      homeSections.style.display = "block";

      loadSections();
      return;
    }

    // 🔍 SEARCH
    const filtered = PRODUCTS_DB.filter(p =>
      p.name.toLowerCase().includes(keyword)
    );

    homeSections.style.display = "none";
    searchResult.style.display = "grid";
    searchTitle.style.display = "block";

    renderProductLists(filtered, "search-result");
  });
});


function renderProductsByCategory(category, elementId) {
  const filtered = PRODUCTS_DB.filter(p => p.category === category);
  renderProductLists(filtered, elementId);
}

const sortSelect = document.getElementById("sortSelect");

if (sortSelect) {
  sortSelect.addEventListener("change", e => {
    const value = e.target.value;

    let sortedProducts = [...currentProducts];

    if (value === "low-to-high") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (value === "high-to-low") {
      sortedProducts.sort((a, b) => b.price - a.price);
    }

    renderProductLists(sortedProducts, "product-list");
  });
}



let slideIndex = 0;

