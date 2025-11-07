// Back Office Logic
const productForm = document.getElementById("productForm")
const submitBtn = document.getElementById("submitBtn")
const submitBtnText = document.getElementById("submitBtnText")
const resetBtn = document.getElementById("resetBtn")
const deleteBtn = document.getElementById("deleteBtn")
const pageTitle = document.getElementById("pageTitle")

let isEditMode = false
let currentProductId = null
let confirmModal

document.addEventListener("DOMContentLoaded", init)

function init() {
  // Initialize Bootstrap modal
  const modalElement = document.getElementById("confirmModal")
  if (modalElement) {
    confirmModal = new bootstrap.Modal(modalElement)
  }

  // Check if we're in edit mode
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("id")

  if (productId) {
    isEditMode = true
    currentProductId = productId
    loadProductForEdit(productId)
  }

  // Form submission
  productForm.addEventListener("submit", handleSubmit)

  // Reset button
  resetBtn.addEventListener("click", handleReset)

  // Delete button
  deleteBtn.addEventListener("click", handleDeleteClick)
}

async function loadProductForEdit(productId) {
  try {
    const product = await getProductById(productId)

    // Update UI for edit mode
    pageTitle.textContent = "Modifica Manga"
    submitBtnText.textContent = "Salva Modifiche"
    deleteBtn.classList.remove("d-none")

    // Fill form
    document.getElementById("productId").value = product._id
    document.getElementById("name").value = product.name
    document.getElementById("description").value = product.description
    document.getElementById("brand").value = product.brand
    document.getElementById("imageUrl").value = product.imageUrl
    document.getElementById("price").value = product.price

    showAlert("Prodotto caricato. Modifica i campi e salva.", "info")
  } catch (error) {
    showAlert(error.message, "danger")
    setTimeout(() => {
      window.location.href = "backoffice.html"
    }, 2000)
  }
}

async function handleSubmit(e) {
  e.preventDefault()

  // Validate form
  if (!productForm.checkValidity()) {
    e.stopPropagation()
    productForm.classList.add("was-validated")
    showAlert("Compila tutti i campi obbligatori correttamente.", "warning")
    return
  }

  // Get form data
  const productData = {
    name: document.getElementById("name").value.trim(),
    description: document.getElementById("description").value.trim(),
    brand: document.getElementById("brand").value.trim(),
    imageUrl: document.getElementById("imageUrl").value.trim(),
    price: parseFloat(document.getElementById("price").value),
  }

  // Validate price
  if (isNaN(productData.price) || productData.price <= 0) {
    showAlert("Il prezzo deve essere un numero positivo.", "warning")
    return
  }

  try {
    submitBtn.disabled = true
    submitBtnText.textContent = isEditMode ? "Salvataggio..." : "Creazione..."

    if (isEditMode) {
      await updateProduct(currentProductId, productData)
      showAlert("Manga aggiornato con successo!", "success")
    } else {
      await createProduct(productData)
      showAlert("Manga creato con successo!", "success")
      productForm.reset()
      productForm.classList.remove("was-validated")
    }

    // Redirect after 1.5 seconds
    setTimeout(() => {
      window.location.href = "index.html"
    }, 1500)
  } catch (error) {
    showAlert(error.message, "danger")
  } finally {
    submitBtn.disabled = false
    submitBtnText.textContent = isEditMode
      ? "Salva Modifiche"
      : "Aggiungi Manga"
  }
}

function handleReset(e) {
  e.preventDefault()

  if (isEditMode) {
    showConfirmModal(
      "Conferma Reset",
      "Sei sicuro di voler annullare le modifiche? Verrai reindirizzato alla home.",
      () => {
        window.location.href = "index.html"
      }
    )
  } else {
    showConfirmModal(
      "Conferma Reset",
      "Sei sicuro di voler cancellare tutti i dati inseriti nel form?",
      () => {
        productForm.reset()
        productForm.classList.remove("was-validated")
        showAlert("Form resettato.", "info")
      }
    )
  }
}

function handleDeleteClick(e) {
  e.preventDefault()

  showConfirmModal(
    "Conferma Eliminazione",
    "Sei sicuro di voler eliminare questo manga? Questa azione non può essere annullata.",
    async () => {
      try {
        deleteBtn.disabled = true
        await deleteProduct(currentProductId)
        showAlert("Manga eliminato con successo!", "success")

        setTimeout(() => {
          window.location.href = "index.html"
        }, 1500)
      } catch (error) {
        showAlert(error.message, "danger")
        deleteBtn.disabled = false
      }
    }
  )
}

function showConfirmModal(title, message, onConfirm) {
  if (!confirmModal) return

  document.getElementById("confirmModalTitle").textContent = title
  document.getElementById("confirmModalBody").textContent = message

  const confirmBtn = document.getElementById("confirmActionBtn")

  // Remove old listeners
  const newConfirmBtn = confirmBtn.cloneNode(true)
  confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn)

  // Add new listener
  newConfirmBtn.addEventListener("click", () => {
    confirmModal.hide()
    onConfirm()
  })

  confirmModal.show()
}
