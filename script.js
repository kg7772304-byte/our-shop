let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".add-to-cart");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const productDiv = btn.parentElement;
    const name = productDiv.dataset.name;
    const price = productDiv.dataset.price;

    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${name} added to cart!`);
  });
});

