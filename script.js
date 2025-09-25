document.addEventListener("DOMContentLoaded", () => {
  const products = [
    {
      id: 1, name: "Premium Wireless Headphones", price: 299, category: "electronics",
     image: "assets/images/headphone.png",
      rating: 4.8, description: "Experience crystal-clear audio with these comfortable, noise-cancelling headphones."
    },
    {
      id: 2, name: "Smart Fitness Watch", price: 249, category: "electronics",
      image: "assets/images/watch.png",
      rating: 4.6, description: "Track your workouts and health metrics with a sleek, minimalist design."
    },
    {
      id: 3, name: "Organic Coffee Blend", price: 24, category: "books",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=400&h=300&fit=crop",
      rating: 4.9, description: "A rich, aromatic blend of sustainably sourced organic coffee beans."
    },
    {
      id: 4, name: "Minimalist Desk Lamp", price: 89, category: "home",
      image: "assets/images/lamp.png",
      rating: 4.4, description: "A stylish and functional lamp with adjustable brightness for a perfect workspace."
    },
    {
      id: 5, name: "Leather Crossbody Bag", price: 149, category: "clothing",
      image: "assets/images/ba.png",
      rating: 4.7, description: "Crafted from genuine leather, this bag offers both style and durability."
    },
    {
      id: 6, name: "Artisan Ceramic Mug", price: 28, category: "home",
      image: "assets/images/mug.png",
      rating: 4.5, description: "Hand-painted ceramic mug, perfect for your morning coffee or tea."
    },
    {
      id: 7, name: "Yoga Mat", price: 79, category: "home",
      image: "assets/images/mat.png",
      rating: 4.4, description: "A non-slip yoga mat designed for comfort and stability during your practice."
    },
    {
      id: 8, name: "Waterproof Backpack", price: 89, category: "clothing",
      image: "assets/images/backpack.png",
      rating: 4.3, description: "Keep your belongings safe and dry with this durable, waterproof backpack."
    }
  ];

  const productListEl = document.getElementById("product-list");
  const featuredProductsEl = document.getElementById("featured-products");
  const categoryFilterEl = document.getElementById("category-filter");
  const cartIconEl = document.querySelector(".cart-icon");
  const cartDisplayEl = document.getElementById("cart-display");
  const cartItemsEl = document.getElementById("cart-items");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const productModalEl = document.getElementById("product-modal");
  const closeModalBtn = document.querySelector(".close-btn");
  const modalDetailsEl = document.querySelector(".modal-details");
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  const cartCountEl = document.getElementById("cart-count");
  const cartTotalPriceEl = document.getElementById("cart-total-price");
  const successMessageEl = document.getElementById("success-message");

  let cart = [];
  let currentProduct = null;

  const showSuccessMessage = () => {
    if (!successMessageEl) return;
    successMessageEl.classList.add("show");
    setTimeout(() => {
      successMessageEl.classList.remove("show");
    }, 2000); 
  };

  const renderProducts = (element, productsToRender) => {
    if (!element) return;
    element.innerHTML = "";
    if (productsToRender.length === 0) {
      element.innerHTML = "<p style='text-align: center;'>No products found.</p>";
      return;
    }
    productsToRender.forEach(product => {
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.dataset.id = product.id;
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-content">
          <span class="category">${product.category}</span>
          <h3 class="product-title">${product.name}</h3>
          <div class="product-rating">
            ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
            ${product.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
            (${product.rating})
          </div>
          <p class="price">$${product.price.toFixed(2)}</p>
          <button class="add-to-cart-btn-in-card" data-id="${product.id}">Add to Cart</button>
        </div>
      `;
      element.appendChild(card);
    });
  };

  const showProductModal = (product) => {
    if (!modalDetailsEl || !productModalEl) return;
    currentProduct = product;
    modalDetailsEl.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
      <p>${product.description}</p>
    `;
    productModalEl.style.display = "flex";
  };

  const updateCartDisplay = () => {
    if (!cartItemsEl || !cartTotalPriceEl) return;
    cartItemsEl.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
      total += item.price;
      const cartItemEl = document.createElement("div");
      cartItemEl.classList.add("cart-item");
      cartItemEl.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="item-details">
          <h4>${item.name}</h4>
          <p>$${item.price.toFixed(2)}</p>
        </div>
      `;
      cartItemsEl.appendChild(cartItemEl);
    });

    cartTotalPriceEl.textContent = total.toFixed(2);
    
    if (cart.length === 0) {
      cartItemsEl.innerHTML = "<p class='empty-cart-message'>Your cart is empty.</p>";
    }
  };

  if (productListEl) {
    productListEl.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      if (card && !e.target.classList.contains("add-to-cart-btn-in-card")) {
        const productId = parseInt(card.dataset.id);
        const product = products.find(p => p.id === productId);
        if (product) {
          showProductModal(product);
        }
      }
    });

    productListEl.addEventListener("click", (e) => {
      if (e.target.classList.contains("add-to-cart-btn-in-card")) {
        const productId = parseInt(e.target.dataset.id);
        const productToAdd = products.find(p => p.id === productId);
        if (productToAdd) {
          cart.push(productToAdd);
          updateCartDisplay();
          showSuccessMessage();
        }
      }
    });
  }
  
  if (featuredProductsEl) {
    featuredProductsEl.addEventListener("click", (e) => {
      if (e.target.classList.contains("add-to-cart-btn-in-card")) {
        const productId = parseInt(e.target.dataset.id);
        const productToAdd = products.find(p => p.id === productId);
        if (productToAdd) {
          cart.push(productToAdd);
          updateCartDisplay();
          showSuccessMessage();
        }
      }
    });
  }

  if (categoryFilterEl) {
    categoryFilterEl.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (button) {
        const category = button.dataset.category;
        categoryFilterEl.querySelectorAll("button").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        const filteredProducts = category === "all" ? products : products.filter(p => p.category === category);
        renderProducts(productListEl, filteredProducts);
      }
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      if (productModalEl) {
        productModalEl.style.display = "none";
      }
    });
  }

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      if (currentProduct) {
        cart.push(currentProduct);
        updateCartDisplay();
        if (productModalEl) {
          productModalEl.style.display = "none";
        }
        showSuccessMessage();
      }
    });
  }

  if (cartIconEl) {
    cartIconEl.addEventListener("click", (e) => {
      e.preventDefault(); 
      if (cartDisplayEl) {
        cartDisplayEl.classList.add("show");
        updateCartDisplay();
      }
    });
  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", () => {
      if (cartDisplayEl) {
        cartDisplayEl.classList.remove("show");
      }
    });
  }

document.getElementById("place-order-btn").addEventListener("click", function() {
    alert("Order Placed Successfully!");
});


  window.addEventListener("click", (e) => {
    if (productModalEl && e.target === productModalEl) {
      productModalEl.style.display = "none";
    }
  });

  if (productListEl) {
    renderProducts(productListEl, products);
  }
  if (featuredProductsEl) {
    const featuredProducts = products.slice(0, 3);
    renderProducts(featuredProductsEl, featuredProducts);
  }
});

