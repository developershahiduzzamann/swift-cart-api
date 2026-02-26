let cartData = [];

const toggleCart = () => {
    document.getElementById("cart-drawer").classList.toggle("translate-x-full");
    document.getElementById("cart-overlay").classList.toggle("hidden");
};

document.getElementById("cart").addEventListener("click", (e) => {
    e.preventDefault();
    toggleCart();
});

const addToCart = (id, title, price, image) => {
    const existing = cartData.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cartData.push({ id, title, price, image, quantity: 1 });
    }
    updateCartUI();
};

const updateCartUI = () => {
    const container = document.getElementById("cart-items-container");
    const totalElement = document.getElementById("cart-total");
    const countElement = document.getElementById("cart-count");

    container.innerHTML = "";
    let total = 0;

    cartData.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement("div");
        div.className = "flex items-center gap-4 mb-4 bg-gray-50 p-3 rounded-lg border";
        div.innerHTML = `
            <img src="${item.image}" class="w-12 h-12 object-contain bg-white rounded">
            <div class="flex-1">
                <h4 class="text-sm font-bold line-clamp-1">${item.title}</h4>
                <p class="text-xs text-gray-500">$${item.price} x ${item.quantity}</p>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:scale-110 transition"><i class="fa-solid fa-trash"></i></button>
        `;
        container.appendChild(div);
    });

    totalElement.innerText = `$${total.toFixed(2)}`;
    countElement.innerText = cartData.reduce((acc, item) => acc + item.quantity, 0);
};

const removeFromCart = (id) => {
    cartData = cartData.filter(item => item.id !== id);
    updateCartUI();
};



const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
    });
});

document.getElementById("btn-learn").addEventListener('click', function () {
    document.getElementById("banner-section").style.display = 'none';
    document.getElementById("choose-us").style.display = 'none';
    document.getElementById("trending").style.display = 'none';
    document.getElementById("main-product").style.display = 'block';
})
document.getElementById("btn-faq").addEventListener('click', function () {
    document.getElementById("banner-section").style.display = 'block';
    document.getElementById("choose-us").style.display = 'block';
    document.getElementById("trending").style.display = 'block';
    document.getElementById("main-product").style.display = 'none';
})

document.getElementById("main-product").style.display = 'none';
const ProductButton = document.getElementById("product-btn");
ProductButton.addEventListener('click', function () {
    document.getElementById("banner-section").style.display = 'none';
    document.getElementById("choose-us").style.display = 'none';
    document.getElementById("trending").style.display = 'none';
    document.getElementById("main-product").style.display = 'block';
});

const HometButton = document.getElementById("home");
HometButton.addEventListener('click', function () {
    document.getElementById("banner-section").style.display = 'block';
    document.getElementById("choose-us").style.display = 'block';
    document.getElementById("trending").style.display = 'block';
    document.getElementById("main-product").style.display = 'none';
});



const loadCatagory = (id) => {
    document.getElementById("product-container").innerHTML = "";
    fetch(`https://fakestoreapi.com/products/category/${id}`)
        .then(res => res.json())
        .then(data => {
            loadAllProduct(data);
        })
}
const loadProductButton = () => {
    fetch("https://fakestoreapi.com/products/categories")
        .then(res => res.json())
        .then(data => displayCategories(data))
}
const setActiveButton = (clickedBtn) => {
    const allButtons = document.querySelectorAll(".category-btn");

    allButtons.forEach(btn => {
        btn.classList.remove("bg-indigo-600", "text-white");
        btn.classList.add("bg-transparent", "text-black");
    });

    clickedBtn.classList.remove("bg-transparent", "text-black");
    clickedBtn.classList.add("bg-indigo-600", "text-white");
};

const displayCategories = (categories) => {
    const buttonContainer = document.getElementById("button-container");
    buttonContainer.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.innerText = "All";
    allBtn.className = "category-btn border border-gray-300 px-4 py-1 rounded-full text-sm capitalize mx-1";
    allBtn.addEventListener("click", (event) => {
        allProduct();
        setActiveButton(event.target);
    });
    buttonContainer.appendChild(allBtn);

    categories.forEach(item => {
        const btn = document.createElement("button");
        btn.innerText = item;
        btn.className = "category-btn border border-gray-300 px-4 py-1 rounded-full text-sm capitalize hover:bg-indigo-600 hover:text-white mx-1";

        btn.addEventListener("click", (event) => {
            loadCatagory(item);
            setActiveButton(event.target);
        });

        buttonContainer.appendChild(btn);
    });
}
//Load Caed Data
const allProduct = () => {
    fetch("https://fakestoreapi.com/products/")
        .then(res => res.json())
        .then(data => {
            loadAllProduct(data)
        })
}
const loadAllProduct = (products) => {
    const productContainer = document.getElementById("product-container");

    products.forEach(product => {
        const cart = document.createElement("div");
        cart.innerHTML = `
        <div class="border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition max-w-sm">
                        <div class="bg-gray-100 rounded-lg h-56 flex items-center justify-center mb-4">
                            <img src="${product.image}" alt="Product"
                                class="h-40 object-contain">
                        </div>

                        <div class="flex justify-between items-center mb-2">
                            <span class="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded font-medium capitalize">${product.category}</span>
                            <div class="flex items-center text-gray-500 text-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400 mr-1"
                                    viewBox="0 0 20 20" fill="currentColor">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                ${product.rating.rate} (${product.rating.count})
                            </div>
                        </div>

                        <h3 class="font-semibold text-gray-800 line-clamp-1 mb-2">${product.title}...</h3>
                        <p class="text-xl font-bold text-gray-900 mb-4">$${product.price}</p>

                        <div class="flex gap-2">
                            <button onclick="displayVidoDetails(${product.id})"
                                class="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white lg:bg-white lg:text-black border border-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 hover:text-white transition">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                Details
                            </button>
                            <button onclick="addToCart(${product.id}, '${product.title.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')"
                                class="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white lg:bg-white lg:text-black border border-gray-300  hover:text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                Add
                            </button>
                        </div>
                    </div>`

        productContainer.appendChild(cart)
    })
}

const displayVidoDetails = async (modal) => {
    const url = `https://fakestoreapi.com/products/${modal}`;

    const res = await fetch(url);
    const data = await res.json();
    displayDetails(data)
}

const displayDetails = (details) => {
    console.log(details)
    const modalContainer = document.getElementById("modal-container")
    modalContainer.innerHTML = `
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                    <div class="bg-[#e9ecef] p-8 flex justify-center items-center h-64">
                        <img src="${details.image}" alt="Fjallraven Backpack"
                            class="h-full object-contain" />
                    </div>
                    <div class="p-5 flex-grow">
                        <div class="flex justify-between items-center mb-3">
                            <span class="bg-[#e0e7ff] text-[#4f46e5] text-xs font-semibold capitalize px-2.5 py-1 rounded-md">${details.category}
                                </span>
                            <div class="flex items-center gap-1 text-sm text-gray-500">
                                <span class="text-yellow-400">★</span> ${details.rating.rate} (${details.rating.count})
                            </div>
                        </div>
                        <h4 class="font-bold text-lg mb-2 text-gray-800 ">${details.title}</h4>
                        <p class="font-semibold text-base mb-2 text-gray-800">${details.description}.</p>
                        <p class="font-extrabold text-xl mb-6 text-gray-900">$${details.price}</p>

                        <div class="flex gap-3">
                            <button onclick="addToCart(${details.id}, '${details.title.replace(/'/g, "\\'")}', ${details.price}, '${details.image}')"
                                class="flex-1 flex items-center justify-center gap-2 py-2.5 bg-indigo-600 text-white lg:bg-white lg:text-black border border-gray-300 rounded-lg text-sm font-medium hover:bg-[#4338ca] hover:text-white transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <circle cx="8" cy="21" r="1" />
                                    <circle cx="19" cy="21" r="1" />
                                    <path
                                        d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                                </svg>
                                Add
                            </button>
                        </div>
                    </div>
                </div>`

    document.getElementById("detailsBtn").showModal()
}

const loadTrendingProducts = () => {
    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(data => {
            const sortedProducts = data.sort((a, b) => b.rating.rate - a.rating.rate);
            const trendingProducts = sortedProducts.slice(0, 3);
            displayTrending(trendingProducts);
        });
}

const displayTrending = (products) => {
    const trendingContainer = document.querySelector("#trending .grid");
    trendingContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col";
        card.innerHTML = `
            <div class="bg-[#e9ecef] p-8 flex justify-center items-center h-64">
                <img src="${product.image}" alt="${product.title}" class="h-full object-contain" />
            </div>
            <div class="p-5 flex-grow">
                <div class="flex justify-between items-center mb-3">
                    <span class="bg-[#e0e7ff] text-[#4f46e5] text-xs font-semibold px-2.5 py-1 rounded-md capitalize">
                        ${product.category}
                    </span>
                    <div class="flex items-center gap-1 text-sm text-gray-500">
                        <span class="text-yellow-400">★</span> ${product.rating.rate} (${product.rating.count})
                    </div>
                </div>
                <h4 class="font-bold text-lg mb-2 text-gray-800 leading-tight line-clamp-1">${product.title}</h4>
                <p class="font-extrabold text-xl mb-6 text-gray-900">$${product.price}</p>
                <div class="flex gap-3">
                    <button onclick="displayVidoDetails(${product.id})"
                                class="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white lg:bg-white lg:text-black border border-gray-300 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 hover:text-white transition">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                Details
                            </button>
                            <button onclick="addToCart(${product.id}, '${product.title.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')"
                                class="flex-1 flex items-center justify-center gap-2 border bg-indigo-600 text-white lg:bg-white lg:text-black border-gray-300  hover:text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                Add
                            </button>
                </div>
            </div>
        `;
        trendingContainer.appendChild(card);
    });
}

loadTrendingProducts();

loadProductButton()
