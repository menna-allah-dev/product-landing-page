const form = document.getElementById("form");
const formNote = document.getElementById("form-note");
const orderNote = document.getElementById("order-note");
const buttons = document.querySelectorAll(".select");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent =
    "Thanks. This is a demo storefront, so nothing was sent and no price list exists yet.";
});

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.closest(".price").querySelector("h3").textContent;
    orderNote.textContent =
      product + " is not really for sale. This page is a portfolio demo, so no order was placed.";
  });
});
