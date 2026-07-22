"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "abcFitnessCart";
  const CUSTOM_ORDER_KEY = "abcFitnessCustomOrder";

  // Newsletter subscription alert on every page.
  document.querySelectorAll(".subscribe-button").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const form = button.closest("form");
      if (form && !form.checkValidity()) {
        form.reportValidity();
        return;
      }
      alert("Thank you for subscribing.");
      if (form) form.reset();
    });
  });

  function readCart() {
    try {
      return JSON.parse(sessionStorage.getItem(CART_KEY)) || [];
    } catch (error) {
      console.error("Unable to read the shopping cart:", error);
      return [];
    }
  }

  function saveCart(cart) {
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function clearStoredCart() {
    sessionStorage.removeItem(CART_KEY);
  }

  const cartModal = document.getElementById("cart-modal");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const viewCartButton = document.getElementById("view-cart-button");
  const closeCartButton = document.getElementById("close-cart-button");
  const clearCartButton = document.getElementById("clear-cart-button");
  const processOrderButton = document.getElementById("process-order-button");

  function renderCart() {
    if (!cartItems || !cartTotal) return;
    const cart = readCart();
    cartItems.replaceChildren();

    if (cart.length === 0) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "empty-cart-message";
      emptyMessage.textContent = "Your shopping cart is empty.";
      cartItems.appendChild(emptyMessage);
      cartTotal.innerHTML = "<strong>Total: $0.00</strong>";
      return;
    }

    const list = document.createElement("ul");
    list.className = "cart-item-list";
    let total = 0;

    cart.forEach((item, index) => {
      total += Number(item.price);
      const listItem = document.createElement("li");
      listItem.textContent = `${index + 1}. ${item.name} - $${Number(item.price).toFixed(2)}`;
      list.appendChild(listItem);
    });

    cartItems.appendChild(list);
    cartTotal.innerHTML = `<strong>Total: $${total.toFixed(2)}</strong>`;
  }

  function openCart() {
    if (!cartModal) return;
    renderCart();
    cartModal.hidden = false;
    document.body.classList.add("modal-open");
    if (closeCartButton) closeCartButton.focus();
  }

  function closeCart() {
    if (!cartModal) return;
    cartModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (viewCartButton) viewCartButton.focus();
  }

  document.querySelectorAll(".add-to-cart-button").forEach((button) => {
    button.addEventListener("click", () => {
      const cart = readCart();
      cart.push({
        name: button.dataset.itemName,
        price: Number(button.dataset.itemPrice)
      });
      saveCart(cart);
      alert("Item added to the cart.");
    });
  });

  if (viewCartButton) viewCartButton.addEventListener("click", openCart);
  if (closeCartButton) closeCartButton.addEventListener("click", closeCart);

  if (cartModal) {
    cartModal.addEventListener("click", (event) => {
      if (event.target === cartModal) closeCart();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cartModal && !cartModal.hidden) closeCart();
  });

  if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
      clearStoredCart();
      renderCart();
      alert("Cart cleared.");
    });
  }

  if (processOrderButton) {
    processOrderButton.addEventListener("click", () => {
      clearStoredCart();
      renderCart();
      alert("Thank you for your order.");
    });
  }

  // Save customer feedback and custom-order information in localStorage.
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const customOrder = {
        fullName: document.getElementById("full-name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        requestType: document.getElementById("request-type").value,
        preferredProgram: document.getElementById("program").value,
        message: document.getElementById("message").value.trim(),
        contactPermission: Boolean(contactForm.elements["contact-permission"].checked),
        submittedAt: new Date().toISOString()
      };

      localStorage.setItem(CUSTOM_ORDER_KEY, JSON.stringify(customOrder));
      alert("Thank you for your message. Your request has been saved.");
      contactForm.reset();
    });
  }
});
