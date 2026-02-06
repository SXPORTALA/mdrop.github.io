const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("keyup", () => {
  const value = searchInput.value.toLowerCase();

  cards.forEach(card => {
    const productName = card
      .querySelector(".product-name")
      .textContent
      .toLowerCase();

    card.style.display = productName.includes(value) ? "flex" : "none";
  });
});
