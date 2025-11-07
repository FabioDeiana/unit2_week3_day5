// Details Page Logic
const loadingState = document.getElementById("loadingState")
const productDetail = document.getElementById("productDetail")
const errorState = document.getElementById("errorState")

document.addEventListener("DOMContentLoaded", loadProductDetails)

async function loadProductDetails() {
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")

  if (!productId) {
    showError("ID prodotto mancante.")
    return
  }

  try {
    const product = await getProductById(productId)
    displayProductDetails(product)
  } catch (error) {
    showError(error.message)
  }
}

function displayProductDetails(product) {
  // Hide loading, show content
  if (loadingState) loadingState.classList.add("d-none")
  if (productDetail) productDetail.classList.remove("d-none")

  // Populate details
  document.getElementById("breadcrumbTitle").textContent = product.name
  document.getElementById("productName").textContent = product.name
  document.getElementById("productBrand").textContent = product.brand
  document.getElementById("productPrice").textContent = formatCurrency(
    product.price
  )
  document.getElementById("productDescription").textContent =
    product.description
  document.getElementById("productId").textContent = product._id

  const productImage = document.getElementById("productImage")
  productImage.src = product.imageUrl
  productImage.alt = product.name
  productImage.onerror = function () {
    this.src =
      "https://via.placeholder.com/600x800?text=Immagine+non+disponibile"
  }

  // Format dates
  if (product.createdAt) {
    document.getElementById("createdAt").textContent = formatDate(
      product.createdAt
    )
  }
  if (product.updatedAt) {
    document.getElementById("updatedAt").textContent = formatDate(
      product.updatedAt
    )
  }

  // Edit button
  const editBtn = document.getElementById("editBtn")
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      window.location.href = `backoffice.html?id=${product._id}`
    })
  }
}

function showError(message) {
  if (loadingState) loadingState.classList.add("d-none")
  if (productDetail) productDetail.classList.add("d-none")
  if (errorState) errorState.classList.remove("d-none")

  showAlert(message, "danger")
}
