// -------- SELECT ALL CART ITEMS -------- //
function updateTotal() {
    let total = 0;

    document.querySelectorAll(".cart-item").forEach(item => {
        const price = parseFloat(item.querySelector(".price").textContent.replace("$", ""));
        const qty = parseInt(item.querySelector(".quantity").textContent);

        total += price * qty;
    });

    document.getElementById("total-price").textContent = total.toFixed(2);
}



// --------- QUANTITY BUTTONS ---------- //
document.querySelectorAll(".plus").forEach(btn => {
    btn.addEventListener("click", function () {
        const quantity = this.parentElement.querySelector(".quantity");
        quantity.textContent = parseInt(quantity.textContent) + 1;

        updateTotal();
    });
});

document.querySelectorAll(".minus").forEach(btn => {
    btn.addEventListener("click", function () {
        const quantity = this.parentElement.querySelector(".quantity");
        let current = parseInt(quantity.textContent);

        if (current > 1) {
            quantity.textContent = current - 1;
            updateTotal();
        }
    });
});



// ----------- DELETE BUTTONS ----------- //
document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", function () {
        const item = this.closest(".cart-item");
        item.remove();   // Remove item completely

        updateTotal();
    });
});



// ----------- LIKE BUTTONS ------------ //
document.querySelectorAll(".like").forEach(btn => {
    btn.addEventListener("click", function () {
        this.classList.toggle("liked");  // Toggle red color
    });
});



// ----------- INITIAL TOTAL ----------- //
updateTotal();
