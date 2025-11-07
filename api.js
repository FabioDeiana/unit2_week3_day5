// API Functions

// GET all products
const getAllProducts = async () => {
  try {
    const response = await fetch(API_CONFIG.baseURL, {
      headers: getHeaders(),
    })

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Errore nel recupero dei prodotti:", error)
    throw new Error(
      "Impossibile recuperare i prodotti. Verifica la connessione."
    )
  }
}

// GET single product by ID
const getProductById = async (productId) => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}${productId}`, {
      headers: getHeaders(),
    })

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Prodotto non trovato")
      }
      throw new Error(`Errore HTTP: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Errore nel recupero del prodotto:", error)
    throw error
  }
}

// POST create new product
const createProduct = async (productData) => {
  try {
    const response = await fetch(API_CONFIG.baseURL, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(productData),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))

      if (response.status === 400) {
        throw new Error(
          "Dati non validi. Controlla che tutti i campi obbligatori siano compilati correttamente."
        )
      } else if (response.status === 500) {
        if (errorData.message && errorData.message.includes("duplicate")) {
          throw new Error("Esiste già un prodotto con questi dati.")
        }
        throw new Error("Errore del server. Verifica i dati inseriti.")
      }
      throw new Error(`Errore HTTP: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Errore nella creazione del prodotto:", error)
    throw error
  }
}

// PUT update existing product
const updateProduct = async (productId, productData) => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}${productId}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(productData),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))

      if (response.status === 400) {
        throw new Error(
          "Dati non validi. Controlla che tutti i campi obbligatori siano compilati correttamente."
        )
      } else if (response.status === 404) {
        throw new Error("Prodotto non trovato.")
      } else if (response.status === 500) {
        throw new Error("Errore del server. Verifica i dati inseriti.")
      }
      throw new Error(`Errore HTTP: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Errore nell'aggiornamento del prodotto:", error)
    throw error
  }
}

// DELETE product
const deleteProduct = async (productId) => {
  try {
    const response = await fetch(`${API_CONFIG.baseURL}${productId}`, {
      method: "DELETE",
      headers: getHeaders(),
    })

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Prodotto non trovato.")
      }
      throw new Error(`Errore HTTP: ${response.status}`)
    }

    return true
  } catch (error) {
    console.error("Errore nell'eliminazione del prodotto:", error)
    throw error
  }
}
