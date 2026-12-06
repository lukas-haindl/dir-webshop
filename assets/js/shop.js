const cartKey = "dir-webshop-demo-quantity";
const maxQuantity = 99;

const addButton = document.querySelector("[data-add-product]");
const productStatus = document.querySelector("[data-product-status]");
const cartItem = document.querySelector("[data-cart-item]");
const cartStatus = document.querySelector("[data-cart-status]");
const quantityLabel = document.querySelector("[data-cart-quantity]");
const increaseButton = document.querySelector('[data-cart-change="1"]');

function readQuantity() {
  const quantity = Number(sessionStorage.getItem(cartKey));
  return Number.isInteger(quantity) && quantity > 0
    ? Math.min(quantity, maxQuantity)
    : 0;
}

function saveQuantity(quantity) {
  if (quantity === 0) {
    sessionStorage.removeItem(cartKey);
  } else {
    sessionStorage.setItem(cartKey, String(quantity));
  }
}

function renderCart() {
  const quantity = readQuantity();
  cartItem.hidden = quantity === 0;
  quantityLabel.textContent = quantity;
  increaseButton.disabled = quantity >= maxQuantity;
  cartStatus.textContent = quantity === 0
    ? "Dein Demo-Warenkorb ist leer."
    : `Menge im Demo-Warenkorb: ${quantity}.`;
}

function showStorageError(status) {
  status.textContent = "Der Demo-Warenkorb kann in diesem Browser gerade nicht gespeichert werden.";
}

if (addButton) {
  addButton.disabled = false;
  addButton.addEventListener("click", () => {
    try {
      const quantity = readQuantity();
      if (quantity >= maxQuantity) {
        productStatus.textContent = "Im Demo-Warenkorb sind höchstens 99 Stück möglich.";
        return;
      }

      saveQuantity(quantity + 1);
      productStatus.textContent = `Produktplatzhalter hinzugefügt. Menge: ${quantity + 1}.`;
    } catch {
      showStorageError(productStatus);
    }
  });
}

if (cartItem) {
  try {
    renderCart();
  } catch {
    showStorageError(cartStatus);
  }

  for (const button of cartItem.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      try {
        const quantity = button.hasAttribute("data-cart-remove")
          ? 0
          : readQuantity() + Number(button.dataset.cartChange);
        saveQuantity(Math.min(maxQuantity, Math.max(0, quantity)));
        renderCart();
      } catch {
        showStorageError(cartStatus);
      }
    });
  }
}
