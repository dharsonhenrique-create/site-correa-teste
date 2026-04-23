
const WHATSAPP_NUMBER = "5511999999999";

const products = [
  {
    id: 1,
    code: "AC-001",
    name: "Porta de madeira maciça",
    category: "Portas",
    price: 890,
    city: "Atibaia/SP",
    condition: "Seminovo",
    stock: "1 unidade",
    size: "2,10m x 0,90m",
    image: "product-01.jpg",
    description: "Peça em ótimo estado visual, ideal para reaproveitamento em reformas residenciais e comerciais. Layout demonstrativo para simular catálogo com imagem real do produto."
  },
  {
    id: 2,
    code: "AC-002",
    name: "Janela de alumínio 4 folhas",
    category: "Janelas",
    price: 1340,
    city: "Campinas/SP",
    condition: "Usado conservado",
    stock: "2 unidades",
    size: "2,00m x 1,20m",
    image: "product-02.jpg",
    description: "Item com boa percepção de valor no catálogo. Exemplo para mostrar como o produto pode ser apresentado com foto, preço, localização e chamada para atendimento."
  },
  {
    id: 3,
    code: "AC-003",
    name: "Bancada em granito com cuba",
    category: "Pias e Bancadas",
    price: 690,
    city: "Jundiaí/SP",
    condition: "Revisado",
    stock: "1 unidade",
    size: "1,60m",
    image: "product-03.jpg",
    description: "Exemplo de item para linha de acabamento. O botão do produto direciona para o WhatsApp já levando as principais informações para o vendedor."
  },
  {
    id: 4,
    code: "AC-004",
    name: "Estrutura metálica para cobertura",
    category: "Estruturas",
    price: 3650,
    city: "Bragança Paulista/SP",
    condition: "Usado",
    stock: "1 lote",
    size: "Sob medida",
    image: "product-04.jpg",
    description: "Produto demonstrativo com apelo mais industrial. Ótimo para reforçar um visual de catálogo robusto, com foco em obras, reformas e reaproveitamento."
  },
  {
    id: 5,
    code: "AC-005",
    name: "Portão de correr em aço",
    category: "Portões",
    price: 2390,
    city: "Atibaia/SP",
    condition: "Usado conservado",
    stock: "1 unidade",
    size: "3,00m x 2,20m",
    image: "product-05.jpg",
    description: "Exemplo de produto com ticket mais alto. Serve para demonstrar ao cliente como itens maiores podem receber destaque com imagem ampla e CTA direto."
  },
  {
    id: 6,
    code: "AC-006",
    name: "Lavatório com cuba de apoio",
    category: "Banheiro",
    price: 420,
    city: "São Paulo/SP",
    condition: "Seminovo",
    stock: "1 unidade",
    size: "0,90m",
    image: "product-06.jpg",
    description: "Peça demonstrativa para mostrar variedade de catálogo. Ajuda o cliente a visualizar uma operação com diferentes tipos de materiais e acabamentos."
  },
  {
    id: 7,
    code: "AC-007",
    name: "Perfil metálico galvanizado",
    category: "Estruturas",
    price: 1150,
    city: "Itatiba/SP",
    condition: "Usado",
    stock: "8 barras",
    size: "6 metros",
    image: "product-07.jpg",
    description: "Item técnico para reforçar a sensação de estoque real e segmentado. Bom para públicos de construção, serralheria e reaproveitamento estrutural."
  },
  {
    id: 8,
    code: "AC-008",
    name: "Conjunto de janelas basculantes",
    category: "Janelas",
    price: 980,
    city: "Valinhos/SP",
    condition: "Seminovo",
    stock: "3 unidades",
    size: "1,50m x 0,80m",
    image: "product-08.jpg",
    description: "Produto exemplo com foto mais limpa, útil para mostrar uma linha de catálogo de acabamento. O layout foi pensado para ficar mais próximo de um e-commerce profissional."
  }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");
const headerLeadBtn = document.getElementById("headerLeadBtn");
const mobileLeadBtn = document.getElementById("mobileLeadBtn");
const ctaLeadBtn = document.getElementById("ctaLeadBtn");
const floatingWhatsapp = document.getElementById("floatingWhatsapp");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const siteHeader = document.getElementById("siteHeader");

const modal = document.getElementById("productModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalCloseSecondary = document.getElementById("modalCloseSecondary");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalCondition = document.getElementById("modalCondition");
const modalCity = document.getElementById("modalCity");
const modalStock = document.getElementById("modalStock");
const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

function formatCurrency(value){
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function buildMessage(product){
  return `Olá! Tenho interesse no produto ${product.name} (${product.code}).

Categoria: ${product.category}
Preço: ${formatCurrency(product.price)}
Condição: ${product.condition}
Localização: ${product.city}
Estoque: ${product.stock}
Medida: ${product.size}

Pode me passar mais informações?`;
}

function buildWhatsappLink(text){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function setStaticLinks(){
  const genericText = "Olá! Vim pelo site e gostaria de mais informações sobre os materiais disponíveis.";
  const proposalText = "Olá! Analisei a demo do site e gostaria de avançar para a personalização.";
  headerLeadBtn.href = buildWhatsappLink(genericText);
  mobileLeadBtn.href = buildWhatsappLink(genericText);
  floatingWhatsapp.href = buildWhatsappLink(genericText);
  ctaLeadBtn.href = buildWhatsappLink(proposalText);
}

function fillCategories(){
  const categories = ["Todos", ...new Set(products.map(item => item.category))];
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function sortProducts(list){
  const sorted = [...list];
  const mode = sortFilter.value;

  if(mode === "price-asc"){
    sorted.sort((a,b) => a.price - b.price);
  } else if(mode === "price-desc"){
    sorted.sort((a,b) => b.price - a.price);
  } else if(mode === "name-asc"){
    sorted.sort((a,b) => a.name.localeCompare(b.name, "pt-BR"));
  } else {
    sorted.sort((a,b) => a.id - b.id);
  }

  return sorted;
}

function createCard(product){
  const article = document.createElement("article");
  article.className = "product-card";

  article.innerHTML = `
    <div class="product-thumb">
      <div class="product-badges">
        <span class="badge-pill badge-category">${product.category}</span>
        <span class="badge-pill badge-condition">${product.condition}</span>
      </div>
      <img src="${product.image}" alt="${product.name}" />
    </div>

    <div class="product-body">
      <div class="product-code">${product.code}</div>
      <h3 class="product-title">${product.name}</h3>
      <div class="product-price">${formatCurrency(product.price)}</div>
      <div class="product-location">📍 ${product.city}</div>

      <div class="product-meta">
        <span class="product-chip">${product.stock}</span>
        <span class="product-chip">${product.size}</span>
      </div>

      <div class="product-actions">
        <button class="btn-card-secondary" data-details="${product.id}">Ver detalhes</button>
        <a class="btn-card-primary" href="${buildWhatsappLink(buildMessage(product))}" target="_blank" rel="noopener noreferrer">Solicitar</a>
      </div>
    </div>
  `;

  return article;
}

function renderProducts(){
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  let filtered = products.filter(product => {
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesText = !term || [
      product.name,
      product.code,
      product.category,
      product.city,
      product.condition
    ].join(" ").toLowerCase().includes(term);

    return matchesCategory && matchesText;
  });

  filtered = sortProducts(filtered);
  productsGrid.innerHTML = "";
  resultsCount.textContent = filtered.length;

  if(!filtered.length){
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach(product => {
    productsGrid.appendChild(createCard(product));
  });

  bindDetailButtons();
}

function openModal(productId){
  const product = products.find(item => item.id === Number(productId));
  if(!product) return;

  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalDescription.textContent = product.description;
  modalPrice.textContent = formatCurrency(product.price);
  modalCondition.textContent = product.condition;
  modalCity.textContent = product.city;
  modalStock.textContent = `${product.stock} • ${product.size}`;
  modalWhatsappBtn.href = buildWhatsappLink(buildMessage(product));

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function bindDetailButtons(){
  document.querySelectorAll("[data-details]").forEach(button => {
    button.addEventListener("click", () => openModal(button.dataset.details));
  });
}

function initReveal(){
  const items = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  items.forEach(item => observer.observe(item));
}

function initHeaderScroll(){
  window.addEventListener("scroll", () => {
    if(window.scrollY > 18){
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });
}

function initCategoryTiles(){
  document.querySelectorAll("[data-category-tile]").forEach(tile => {
    tile.addEventListener("click", () => {
      categoryFilter.value = tile.dataset.categoryTile;
      renderProducts();
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function initMobileMenu(){
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });
}

fillCategories();
setStaticLinks();
renderProducts();
initReveal();
initHeaderScroll();
initCategoryTiles();
initMobileMenu();

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortFilter.addEventListener("change", renderProducts);

modalBackdrop.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
modalCloseSecondary.addEventListener("click", closeModal);

window.addEventListener("keydown", event => {
  if(event.key === "Escape" && !modal.classList.contains("hidden")){
    closeModal();
  }
});
