const form = document.getElementById("form");
const formNote = document.getElementById("form-note");
const orderNote = document.getElementById("order-note");

const boxToggle = document.getElementById("box-toggle");
const boxPanel = document.getElementById("box-panel");
const boxClose = document.getElementById("box-close");
const boxCount = document.getElementById("box-count");
const boxItems = document.getElementById("box-items");
const boxEmpty = document.getElementById("box-empty");
const boxTotal = document.getElementById("box-total");
const buttons = document.querySelectorAll(".select");

const box = [];

function openBox() {
  boxPanel.hidden = false;
  boxToggle.setAttribute("aria-expanded", "true");
}

function closeBox() {
  boxPanel.hidden = true;
  boxToggle.setAttribute("aria-expanded", "false");
}

function renderBox() {
  boxCount.textContent = String(box.length);
  boxItems.textContent = "";

  box.forEach((item, index) => {
    const row = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = item.name + ", " + item.price + " EGP";

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      box.splice(index, 1);
      renderBox();
      orderNote.textContent = item.name + " removed from the box.";
    });

    row.append(label, remove);
    boxItems.append(row);
  });

  const total = box.reduce((sum, item) => sum + item.price, 0);
  boxEmpty.hidden = box.length > 0;
  boxTotal.hidden = box.length === 0;
  boxTotal.textContent = "Total " + total + " EGP, not charged";
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    box.push({ name, price });
    renderBox();
    openBox();

    orderNote.textContent = name + " is in the box. Nothing is ordered or charged: this page is a portfolio demo.";

    button.textContent = "Added";
    button.classList.add("added");
    window.setTimeout(() => {
      button.textContent = "Add to box";
      button.classList.remove("added");
    }, 1400);
  });
});

boxToggle.addEventListener("click", () => {
  if (boxPanel.hidden) {
    openBox();
  } else {
    closeBox();
  }
});

boxClose.addEventListener("click", closeBox);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent =
    "Thanks. This is a demo storefront, so nothing was sent and no price list exists yet.";
  formNote.classList.add("sent");
});
