// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item to cart
function addToCart(name, price) {
    let item = cart.find(f => f.name === name);
    if(item){
        item.qty++;
    } else {
        cart.push({name: name, price: price, qty: 1});
    }
    updateCart();
}

// Update cart display, totals, and save to localStorage
function updateCart() {
    let cartList = document.getElementById("cartItems");
    cartList.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        
        let li = document.createElement("li");
        li.innerHTML = `
            <div class="item-info">${item.name} - ₹${item.price} x ${item.qty}</div>
            <div class="btn-group">
                <button onclick="increaseQty(${index})">+</button>
                <button onclick="decreaseQty(${index})">-</button>
                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
        cartList.appendChild(li);
    });

    // Calculate GST (5%)
    let gst = subtotal * 0.05;

    // Delivery charges: ₹40 if subtotal > 0 else 0
    let delivery = subtotal > 0 ? 40 : 0;

    // Total = subtotal + gst + delivery
    let total = subtotal + gst + delivery;

    // Update the HTML elements
    document.getElementById("total").innerText = total.toFixed(2);
    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("delivery").innerText = delivery.toFixed(2);

    // Save cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
}
// Increase quantity
function increaseQty(index){
    cart[index].qty++;
    updateCart();
}

// Decrease quantity
function decreaseQty(index){
    cart[index].qty--;
    if(cart[index].qty <= 0) cart.splice(index,1);
    updateCart();
}

// Filter foods by category
function filterFood(category){
    let foods = document.querySelectorAll(".food");
    foods.forEach(food=>{
        if(category==="all" || food.classList.contains(category)) food.style.display="block";
        else food.style.display="none";
    });
}

// Search foods
function searchFood(){
    let input = document.getElementById("search").value.toLowerCase();
    let foods = document.querySelectorAll(".food");
    foods.forEach(food=>{
        let name = food.querySelector("h3").innerText.toLowerCase();
        food.style.display = name.includes(input) ? "block" : "none";
    });
}

// Initialize cart on page load
window.onload = updateCart;
