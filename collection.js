var addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var productBox = button.closest(".product-box"); // select parent box
    var productName = productBox.querySelector("p:first-of-type").textContent; // first <p> = name
    var productImage = productBox.querySelector("img").src;
    var productPrice = productBox.querySelector(".price").textContent;

    var product = {
      name: productName,
      image: productImage,
      price: productPrice,
    };

    // Get cart, or create empty
    var cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Push only this product
    cart.push(product);

    // Save back
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(productName + " added to cart!");
  });
});
