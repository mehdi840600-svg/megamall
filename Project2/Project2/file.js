
let cardData = [];

// Fetch JSON
fetch('data.json')
  .then(response => response.json())
  .then(data => {
      cardData = data;
      displaycards(cardData);   // Show items after loading JSON
  })
  .catch(error => console.log("JSON Load Error:", error));

const cardcontainer = document.getElementById('card-container');

function displaycards(cards) {
    let cardsHTML = '';

    cards.forEach(card => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        const inCart = storedCart.find(x => x.id === card.id);
        const qty = inCart ? inCart.quantity : 0;

        cardsHTML += `
            <div class="card">
                <img src="${card.image}" alt="${card.name}">
                
                <h3>${card.name}</h3>
                <p>${card.details}</p>
                <h3>Rs. ${card.price}</h3>

                <button class="add-cart-btn" onclick='addToCart(${JSON.stringify(card)})'>
                    🛒 Add to Cart
                </button>
            </div>
        `;
    });

    cardcontainer.innerHTML = cardsHTML;
}


// FILTER FUNCTION
function filtercards(category) {
    let filtered;

    if (category === "All Deals") {
        filtered = cardData;
    } else {
        filtered = cardData.filter(card => card.category === category);
    }

    displaycards(filtered);

    // Auto-scroll to product section
    scrollToCards();
}

// SEARCH FUNCTION
function searchcards() {
    const searchterm =
      document.getElementById('search-input').value.toLowerCase();

    const filtered = cardData.filter(card =>
        card.name.toLowerCase().includes(searchterm) ||
        card.category.toLowerCase().includes(searchterm) ||
        card.details.toLowerCase().includes(searchterm)
    );

    displaycards(filtered);

    // Auto-scroll when search happens
    if (searchterm.trim() !== "") {
        scrollToCards();
    }
}

// Scroll Function
function scrollToCards() {
    const cardSection = document.querySelector(".card-container");
    if (cardSection) {
        cardSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


        // FLASH TIMER
        let time = 3600; // 1 hour

        setInterval(() => {
            let h = Math.floor(time / 3600);
            let m = Math.floor((time % 3600) / 60);
            let s = time % 60;

            document.getElementById("timer").textContent =
                `${h}h : ${m}m : ${s}s`;

            time--;
        }, 1000);

        function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let exists = cart.find(item => item.id === product.id);

    if (exists) {
        exists.quantity += 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Update card counter instantly
    document.getElementById("qty-" + product.id).innerText =
        exists ? exists.quantity : product.quantity;

    // Update navbar counter
    updateCartCount();

    alert(product.name + " added to cart!");
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.reduce((total, item) => total + item.quantity, 0);

    document.getElementById("cart-count").innerText = count;
}


function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let exists = cart.find(item => item.id === product.id);

    if (exists) {
        exists.quantity += 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    loadCartItems();
}

updateCartCount();

function loadCartItems() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let container = document.getElementById("cart-items");

    if (cart.length === 0) {
        container.innerHTML = `
            <p style="text-align:center; padding:20px; color:#555;">
                Your cart is empty.
            </p>`;
        updateCartCount();
        return;
    }

    container.innerHTML = "";

    cart.forEach(item => {
        let singlePrice = parseInt(item.price);
        let quantity = item.quantity;
        let totalPrice = singlePrice * quantity;

        container.innerHTML += `
            <div style="
                display:flex; 
                gap:12px; 
                margin-bottom:15px; 
                padding:12px; 
                border-radius:10px; 
                background:#f8f9fa; 
                box-shadow:0 2px 6px rgba(0,0,0,0.08);
                border:1px solid #e2e2e2;
            ">
                
                <img src="${item.image}" 
                     style="width:40px; height:40px; border-radius:10px; object-fit:cover; border:1px solid #ddd;">

                <div style="flex:1;">
                    <p style="font-weight:600; margin:0 0 4px 0;">${item.name}</p>

                    <p style="margin:0;">Single Price: 
                        <b style="color:#e67e22;">Rs ${singlePrice}</b>
                    </p>

                    <p style="margin:0;">
                        Quantity:
                        <b style="color:#2980b9;">${quantity}</b>
                    </p>

                    <p style="margin:6px 0 0 0; font-weight:bold; color:#27ae60;">
                        Total: Rs ${totalPrice}
                    </p>

                    <!-- Buttons Section -->
                    <div style="margin-top:8px; display:flex; gap:8px;">
                        <button onclick="increaseQty(${item.id})" 
                            style="padding:5px 20px; background:#27ae60; color:white;
                                   border:none; border-radius:6px; cursor:pointer; font-size:14px;">
                            +
                        </button>

                        <button onclick="decreaseQty(${item.id})" 
                            style="padding:5px 20px; background:#c0392b; color:white;
                                   border:none; border-radius:6px; cursor:pointer; font-size:14px;">
                            -
                        </button>

                        <button onclick="resetItem(${item.id})" 
                            style="padding:5px 15px; background:#7f8c8d; color:white;
                                   border:none; border-radius:6px; cursor:pointer; font-size:14px;">
                            Reset
                        </button>
                    </div>

                </div>
            </div>
        `;
    });

    updateCartCount();
}
function increaseQty(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find(p => p.id === id);

    item.quantity += 1;

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
}
function decreaseQty(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find(p => p.id === id);

    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        // if quantity 1 → remove item
        cart = cart.filter(p => p.id !== id);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
}
function resetItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(p => p.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
}


function toggleCartBox() {
    let box = document.getElementById("cart-box");
    box.style.display = box.style.display === "none" ? "block" : "none";

    loadCartItems(); // always load latest items
}

// ================= CART TOGGLE =================
function toggleCartBox() {
    let box = document.getElementById("cart-box");
    box.style.display = box.style.display === "none" ? "block" : "none";
    loadCartItems();
}

// ================= HOVER EFFECT (DESKTOP) =================
document.querySelector(".cart-wrapper").addEventListener("mouseenter", () => {
    if (window.innerWidth > 800) {
        document.getElementById("cart-box").style.display = "block";
    }
});

document.querySelector(".cart-wrapper").addEventListener("mouseleave", () => {
    if (window.innerWidth > 800) {
        document.getElementById("cart-box").style.display = "none";
    }
});
let currentIndex = 0;
const wrapper = document.getElementById("testimonialWrapper");
const totalSlides = wrapper.children.length;
const dotsContainer = document.getElementById("testimonialDots");

/* Create dots */
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.onclick = () => moveToSlide(i);
    dotsContainer.appendChild(dot);
}

function updateDots() {
    document.querySelectorAll(".dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
    });
}

function moveToSlide(index) {
    currentIndex = index;
    wrapper.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
}

function nextTestimonial() {
    currentIndex = (currentIndex + 1) % totalSlides;
    moveToSlide(currentIndex);
}

function prevTestimonial() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    moveToSlide(currentIndex);
}

/* Auto Slide */
setInterval(nextTestimonial, 4000);

/* Initialize */
updateDots();
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Inputs
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    // Error fields
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let successMsg = document.getElementById("successMsg");

    let isValid = true;

    // Name validation
    if (name.value.trim() === "") {
        nameError.textContent = "Please enter your name";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email address";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // Message validation
    if (message.value.trim().length < 10) {
        messageError.textContent = "Message must be at least 10 characters";
        isValid = false;
    } else {
        messageError.textContent = "";
    }

    // Success
    if (isValid) {
        successMsg.textContent = "Your message has been sent successfully! ✔";

        // Clear form
        name.value = "";
        email.value = "";
        message.value = "";

        setTimeout(() => (successMsg.textContent = ""), 3000);
    }
});
 // FAQ Toggle Animation
document.querySelectorAll(".faq-item").forEach(item => {
    item.addEventListener("click", () => {
        
        // Close all other FAQs
        document.querySelectorAll(".faq-item").forEach(faq => {
            if (faq !== item) faq.classList.remove("active");
        });
        
        // Toggle selected
        item.classList.toggle("active");
    });
});
// Smooth Scroll for dropdown links
document.querySelectorAll('.dropdown-content a').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }

        // Auto close dropdown on mobile
        if (window.innerWidth < 768) {
            document.querySelector('.dropdown-content').style.display = "none";
        }
    });
});

// Toggle dropdown manually for mobile
document.querySelector(".dropbtn").addEventListener("click", () => {
    let menu = document.querySelector(".dropdown-content");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
});
