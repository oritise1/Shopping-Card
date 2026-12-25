document.addEventListener("DOMContentLoaded", () => {
  const listProducts = document.querySelector(".list-products");
  const totalElement = document.querySelector(".total");

  if (!listProducts || !totalElement) return;

  const parseUnitPrice = (card) => {
    const text = card.querySelector(".unit-price")?.textContent ?? "0";
    const match = text.match(/[\d.]+/);
    return match ? Number(match[0]) : 0;
  };

  const parseQuantity = (card) => {
    const text = card.querySelector(".quantity")?.textContent ?? "0";
    return Math.max(0, Number.parseInt(text, 10) || 0);
  };

  const updateTotalPrice = () => {
    const cards = [...listProducts.querySelectorAll(".card")];
    const total = cards.reduce(
      (sum, card) => sum + parseUnitPrice(card) * parseQuantity(card),
      0
    );
    totalElement.textContent = `${total} $`;
  };

  const actions = {
    "fa-plus-circle": (card) => {
      const quantityEl = card.querySelector(".quantity");
      if (!quantityEl) return;
      quantityEl.textContent = String(parseQuantity(card) + 1);
      updateTotalPrice();
    },

    "fa-minus-circle": (card) => {
      const quantityEl = card.querySelector(".quantity");
      if (!quantityEl) return;
      const nextQty = Math.max(0, parseQuantity(card) - 1);
      quantityEl.textContent = String(nextQty);
      updateTotalPrice();
    },

    "fa-trash-alt": (card) => {
      const wrapper = card.closest(".card-body") ?? card;
      wrapper.remove();
      updateTotalPrice();
    },

    "fa-heart": (icon) => {
      const isLiked = icon.classList.toggle("liked");
      icon.style.color = isLiked ? "#e0245e" : "black";
    },
  };

  listProducts.addEventListener("click", (event) => {
    const icon = event.target.closest("i");
    if (!icon || !listProducts.contains(icon)) return;

    const card = icon.closest(".card");
    if (!card) return;

    if (icon.classList.contains("fa-plus-circle")) {
      actions["fa-plus-circle"](card);
    } else if (icon.classList.contains("fa-minus-circle")) {
      actions["fa-minus-circle"](card);
    } else if (icon.classList.contains("fa-trash-alt")) {
      actions["fa-trash-alt"](card);
    } else if (icon.classList.contains("fa-heart")) {
      actions["fa-heart"](icon);
    }
  });

  updateTotalPrice();
});