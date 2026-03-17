// SELECT ELEMENTS
let plusBtns = document.querySelectorAll(".plus");
let minusBtns = document.querySelectorAll(".minus");
let deleteBtns = document.querySelectorAll(".delete");
let likeBtns = document.querySelectorAll(".like");
let total = document.querySelector(".total");

// FUNCTION TO UPDATE TOTAL PRICE
function updateTotal() {
  let totalPrice = 0;

  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    let unitPrice = card.querySelector(".unit-price").textContent;
    let quantity = card.querySelector(".quantity").textContent;

    unitPrice = parseInt(unitPrice);
    quantity = parseInt(quantity);

    totalPrice += unitPrice * quantity;
  });

  total.textContent = totalPrice + " $";
}

// INCREASE QUANTITY
plusBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantitySpan = btn.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent);

    quantity++;
    quantitySpan.textContent = quantity;

    updateTotal();
  });
});

// DECREASE QUANTITY
minusBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantitySpan = btn.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);

    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
    }

    updateTotal();
  });
});

// DELETE ITEM
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let card = btn.closest(".card");
    card.remove();

    updateTotal();
  });
});

// TOGGLE FAVORITE
likeBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    btn.classList.toggle("text-danger");
  });
});
