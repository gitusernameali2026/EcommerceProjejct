// Wait until HTML fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Get search input
    const searchBox = document.getElementById("inputsearch");

    // If search box not found, stop JS (prevents error)
    if (!searchBox) {
        console.error("Search input not found (id='inputsearch')");
        return;
    }

    // Get all product cards
    const products = document.querySelectorAll(".product");

    // Debug check
    console.log("Products found:", products.length);

    // Search logic
    searchBox.addEventListener("keyup", function () {
        const searchValue = searchBox.value.toUpperCase();

        products.forEach(function (product) {
            const nameTag = product.querySelector("p, h3, h4");

            if (!nameTag) return;

            const productName = nameTag.innerText.toUpperCase();

            if (productName.includes(searchValue)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });

});
//button events
