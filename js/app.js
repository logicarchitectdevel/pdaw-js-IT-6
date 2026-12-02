
const quantityInput = document.getElementById("quantity");
const priceInput = document.getElementById("price");

const quantityError = document.getElementById("quantity-error");
const priceError = document.getElementById("price-error");

const calculateButton = document.getElementById("calculate-btn");
const clearButton = document.getElementById("clear-btn");

const resultBox = document.getElementById("result-box");
const resultTotal = document.getElementById("result-total");
const deliveryVerdict = document.getElementById("delivery-verdict");

calculateButton.addEventListener("click", function () {
    const quantity = parseFloat(quantityInput.value);
    const price = parseFloat(priceInput.value);

    let valid = true;

    quantityInput.classList.remove("input-error");
    priceInput.classList.remove("input-error");

    quantityError.style.display = "none";
    priceError.style.display = "none";

    resultBox.style.display = "none";

    if (quantityInput.value.trim() === "" || isNaN(quantity) || quantity < 1 || quantity > 100) {
        quantityInput.classList.add("input-error");
        quantityError.style.display = "block";
        valid = false;
    }

    if (priceInput.value.trim() === "" || isNaN(price) || price < 5 || price > 100) {
        priceInput.classList.add("input-error");
        priceError.style.display = "block";
        valid = false;
    }

    if (valid === false) {
        return;
    }

    const total = quantity * price;

    resultTotal.textContent = "Costul coșului: " + total.toFixed(2) + " lei";

    if (total < 100) {
        deliveryVerdict.textContent = "Livrare: 30 lei";
        resultBox.className = "result-green";
    } else if (total < 300) {
        deliveryVerdict.textContent = "Livrare: 15 lei";
        resultBox.className = "result-orange";
    } else {
        deliveryVerdict.textContent = "Livrare gratuită";
        resultBox.className = "result-red";
    }

    resultBox.style.display = "block";
});

clearButton.addEventListener("click", function () {
    quantityInput.value = "";
    priceInput.value = "";

    quantityInput.classList.remove("input-error");
    priceInput.classList.remove("input-error");

    quantityError.style.display = "none";
    priceError.style.display = "none";

    resultBox.style.display = "none";
});
