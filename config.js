// API Configuration
const API_CONFIG = {
  baseURL: "https://striveschool-api.herokuapp.com/api/product/",
  token:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTBkYjRkYmY0YmQ0NzAwMTU4NWIxZGUiLCJpYXQiOjE3NjI1MDU5NDcsImV4cCI6MTc2MzcxNTU0N30.6aHw2CIGQEVJgxleoWRqN1KilNi3LfrEjV5a0qoHhwA",
}

// Get authorization headers
const getHeaders = () => ({
  Authorization: `Bearer ${API_CONFIG.token}`,
  "Content-Type": "application/json",
})

// Utility function to show alerts
const showAlert = (message, type = "info", containerId = "alertArea") => {
  const alertContainer = document.getElementById(containerId)
  if (!alertContainer) return

  const alertDiv = document.createElement("div")
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`
  alertDiv.role = "alert"
  alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `

  alertContainer.innerHTML = ""
  alertContainer.appendChild(alertDiv)

  // Auto-dismiss after 5 seconds
  setTimeout(() => {
    if (alertDiv.parentElement) {
      alertDiv.classList.remove("show")
      setTimeout(() => alertDiv.remove(), 150)
    }
  }, 5000)
}

// Format currency
const formatCurrency = (price) => {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(price)
}

// Format date
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString("it-IT", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}
