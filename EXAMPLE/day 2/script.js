let products = [
    { name: "Men Shirt", category: "men" },
    { name: "Women Dress", category: "women" },
    { name: "Kids T-shirt", category: "kids" },
    { name: "Men Jeans", category: "men" },
    { name: "Women Saree", category: "women" },
    { name: "Kids Shoes", category: "kids" }
];


let productContainer = document.getElementById("productContainer");
let searchInput = document.getElementById("searchInput");
let menuList = document.getElementById("menuList");
let changeusers = document.getElementById("changeusers");



function renderProducts(data) {
    productContainer.innerHTML = ""

    if (data.length === 0) {
        productContainer.innerHTML = "<h3 style='padding:20px'>No Products Found</h3>";
        return;
    }

    data.forEach(item => {
        let card = document.createElement("div")
        card.className = "product-card"

        card.innerHTML = `
            <h4>${item.name}</h4>
            <p>Category: ${item.category}</p>
        `
        productContainer.appendChild(card)
    })
}

searchInput.addEventListener("keyup", function (e) {
    let value = e.target.value.toLowerCase().trim();

    if (value === "") {
        renderProducts(products);
        return;
    }

    let result = products.filter(p =>
        p.name.toLowerCase().includes(value) ||
        p.category.toLowerCase().includes(value)
    );


    renderProducts(result);
})



window.onload = function(){
    renderProducts(products);
    setUserIcon();
};