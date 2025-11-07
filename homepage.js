// Homepage Logic
const productsContainer = document.getElementById("productsContainer")
const loadingSpinner = document.getElementById("loadingSpinner")
const emptyState = document.getElementById("emptyState")

// Load products on page load
document.addEventListener("DOMContentLoaded", loadProducts)

async function loadProducts() {
  try {
    showLoading(true)
    const products = await getAllProducts()

    if (products.length === 0) {
      showEmptyState()
    } else {
      displayProducts(products)
    }
  } catch (error) {
    showAlert(error.message, "danger")
  } finally {
    showLoading(false)
  }
}

function showLoading(show) {
  if (loadingSpinner) {
    loadingSpinner.classList.toggle("d-none", !show)
  }
}

function showEmptyState() {
  if (productsContainer) productsContainer.classList.add("d-none")
  if (emptyState) emptyState.classList.remove("d-none")
}

function displayProducts(products) {
  if (!productsContainer) return

  if (emptyState) emptyState.classList.add("d-none")
  productsContainer.classList.remove("d-none")
  productsContainer.innerHTML = ""

  products.forEach((product) => {
    const productCard = createProductCard(product)
    productsContainer.appendChild(productCard)
  })
}

function createProductCard(product) {
  const col = document.createElement("div")
  col.className = "col-sm-6 col-md-4 col-lg-3"

  col.innerHTML = `
        <div class="card h-100 shadow-sm border-0 product-card">
            <img src="${
              product.imageUrl
            }" class="card-img-top product-img" alt="${product.name}" 
                 onerror="this.src='https://via.placeholder.com/300x400?text=Immagine+non+disponibile'">
            <div class="card-body d-flex flex-column">
                <span class="badge bg-secondary align-self-start mb-2">${
                  product.brand
                }</span>
                <h5 class="card-title fw-semibold">${product.name}</h5>
                <p class="card-text text-muted small flex-grow-1">${truncateText(
                  product.description,
                  100
                )}</p>
                <div class="mt-3">
                    <h4 class="text-primary fw-bold mb-3">${formatCurrency(
                      product.price
                    )}</h4>
                    <div class="d-grid gap-2">
                        <a href="details.html?id=${
                          product._id
                        }" class="btn btn-primary btn-sm">
                            <i class="bi bi-eye"></i> Dettagli
                        </a>
                        <a href="backoffice.html?id=${
                          product._id
                        }" class="btn btn-outline-warning btn-sm">
                            <i class="bi bi-pencil"></i> Modifica
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `

  return col
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + "..."
}
