/* ========================= */
/* script.js */
/* ========================= */

const products = [
  {
    name:"Gaming Mouse",
    price:150000,
    image:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=1200&auto=format&fit=crop"
  },
  {
    name:"Wireless Headset",
    price:300000,
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    name:"Smart Watch",
    price:450000,
    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
  },
  {
    name:"Hoodie Oversize",
    price:200000,
    image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
  }
];

let cart =
JSON.parse(localStorage.getItem("fastore_cart")) || [];

/* REGISTER */

function register(){

  const name =
  document.getElementById("registerName").value;

  const email =
  document.getElementById("registerEmail").value;

  const password =
  document.getElementById("registerPassword").value;

  if(!name || !email || !password){
    alert("Isi semua data 😭");
    return;
  }

  const user = {
    name,
    email,
    password
  };

  localStorage.setItem(
    "fastore_account",
    JSON.stringify(user)
  );

  alert("Register berhasil 🔥");

  window.location.href = "index.html";
}

/* LOGIN */

function login(){

  const email =
  document.getElementById("loginEmail").value;

  const password =
  document.getElementById("loginPassword").value;

  const account =
  JSON.parse(localStorage.getItem("fastore_account"));

  if(!account){
    alert("Akun belum ada 😭");
    return;
  }

  if(
    email === account.email &&
    password === account.password
  ){

    localStorage.setItem("fastore_login","true");

    localStorage.setItem(
      "fastore_user",
      JSON.stringify(account)
    );

    window.location.href =
    "dashboard.html";

  }else{

    alert("Password atau email salah 😵");

  }

}

/* LOGOUT */

function logout(){

  localStorage.removeItem("fastore_login");

  window.location.href = "index.html";
}

/* DASHBOARD */

document.addEventListener("DOMContentLoaded", ()=>{

  const productsContainer =
  document.getElementById("products");

  if(productsContainer){

    const user =
    JSON.parse(localStorage.getItem("fastore_user"));

    if(user){

      document.getElementById("welcomeText")
      .innerText =
      "Welcome, " + user.name;

    }

    loadProducts();
    updateCart();

    const cartButton =
    document.getElementById("cartButton");

    const cartSection =
    document.getElementById("cartSection");

    cartButton.addEventListener("click", ()=>{

      cartSection.classList.add("cart-active");

    });

  }

});

/* CLOSE CART */

function closeCart(){

  document
  .getElementById("cartSection")
  .classList.remove("cart-active");

}

/* LOAD PRODUCTS */

function loadProducts(){

  const productsContainer =
  document.getElementById("products");

  productsContainer.innerHTML = "";

  products.forEach((product,index)=>{

    productsContainer.innerHTML += `
    
      <div class="product">

        <img src="${product.image}">

        <div class="product-content">

          <div class="product-name">
            ${product.name}
          </div>

          <div class="product-price">
            Rp ${product.price.toLocaleString("id-ID")}
          </div>

          <button
            class="buy-btn"
            onclick="addToCart(${index})"
          >
            + Keranjang
          </button>

        </div>

      </div>

    `;

  });

}

/* ADD TO CART */

function addToCart(index){

  cart.push(products[index]);

  localStorage.setItem(
    "fastore_cart",
    JSON.stringify(cart)
  );

  updateCart();

  alert(
    products[index].name +
    " berhasil dimasukkan ke keranjang 🛒"
  );

}

/* UPDATE CART */

function updateCart(){

  const cartItems =
  document.getElementById("cartItems");

  const cartCount =
  document.getElementById("cartCount");

  const totalPrice =
  document.getElementById("totalPrice");

  if(!cartItems) return;

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item)=>{

    total += item.price;

    cartItems.innerHTML += `
    
      <div class="cart-item">

        <h3>${item.name}</h3>

        <p>
          Rp ${item.price.toLocaleString("id-ID")}
        </p>

      </div>

    `;

  });

  cartCount.innerText = cart.length;

  totalPrice.innerText =
  "Rp " + total.toLocaleString("id-ID");

}

/* CHECKOUT */

function checkout(){

  if(cart.length === 0){

    alert("Keranjang kosong");
    return;

  }

  const payment =
  document.getElementById("paymentMethod").value;

  if(payment === ""){

    alert("Pilih metode pembayaran dulu ");
    return;

  }

  alert(

    "✅ Checkout berhasil!\n\n" +

    "💳 Metode Pembayaran:\n" +
    payment +

    "\n\n Terima kasih sudah belanja di FASTORE "

  );

  cart = [];

  localStorage.setItem(
    "fastore_cart",
    JSON.stringify(cart)
  );

  updateCart();

  closeCart();

}
const bundles = [
  {
    main:"Gaming Mouse",
    items:[
      "Wireless Headset",
      "Smart Watch"
    ]
  },
  {
    main:"Hoodie Oversize",
    items:[
      "Smart Watch"
    ]
  }
];

/* LOAD FEATURES */

document.addEventListener("DOMContentLoaded", ()=>{

  loadCompareOptions();
  loadBundleBuilder();

});

/* SMART BUDGET SHOPPING */

function generateBudgetSetup(){

  const budget =
  Number(
    document.getElementById("budgetInput").value
  );

  const result =
  document.getElementById("budgetResult");

  if(!budget){

    result.innerHTML = `
      <p style="color:red;">
        Masukkan budget dulu 😭
      </p>
    `;

    return;
  }

  let total = 0;

  let selected = [];

  products.forEach((product)=>{

    if(total + product.price <= budget){

      selected.push(product);

      total += product.price;

    }

  });

  if(selected.length === 0){

    result.innerHTML = `
      <p style="color:red;">
        Budget terlalu kecil 😭
      </p>
    `;

    return;
  }

  result.innerHTML = `
  
    <h3>
      Setup terbaik untuk budget
      Rp ${budget.toLocaleString("id-ID")}
    </h3>

  `;

  selected.forEach((item)=>{

    result.innerHTML += `
    
      <div class="recommend-item">

        <h4>${item.name}</h4>

        <p>
          Rp ${item.price.toLocaleString("id-ID")}
        </p>

      </div>

    `;

  });

  result.innerHTML += `
  
    <div class="recommend-item">

      <h3>
        Total:
        Rp ${total.toLocaleString("id-ID")}
      </h3>

    </div>

  `;

}

/* PRODUCT COMPARISON */

function loadCompareOptions(){

  const compare1 =
  document.getElementById("compare1");

  const compare2 =
  document.getElementById("compare2");

  if(!compare1 || !compare2) return;

  products.forEach((product,index)=>{

    compare1.innerHTML += `
      <option value="${index}">
        ${product.name}
      </option>
    `;

    compare2.innerHTML += `
      <option value="${index}">
        ${product.name}
      </option>
    `;

  });

}

function compareProducts(){

  const p1 =
  products[
    document.getElementById("compare1").value
  ];

  const p2 =
  products[
    document.getElementById("compare2").value
  ];

  const result =
  document.getElementById("compareResult");

  result.innerHTML = `
  
    <div class="compare-card">

      <h3>⚔ Hasil Comparison</h3>

      <br>

      <p>
        🔥 ${
          p1.price < p2.price
          ? p1.name
          : p2.name
        }
        lebih murah
      </p>

      <p>
        💎 ${
          p1.price > p2.price
          ? p1.name
          : p2.name
        }
        lebih premium
      </p>

      <br>

      <div class="recommend-item">

        <h4>${p1.name}</h4>

        <p>
          Rp ${p1.price.toLocaleString("id-ID")}
        </p>

      </div>

      <div class="recommend-item">

        <h4>${p2.name}</h4>

        <p>
          Rp ${p2.price.toLocaleString("id-ID")}
        </p>

      </div>

    </div>

  `;

}

/* BUNDLE BUILDER */

function loadBundleBuilder(){

  const container =
  document.getElementById("bundleProducts");

  if(!container) return;

  bundles.forEach((bundle)=>{

    container.innerHTML += `
    
      <div class="bundle-card">

        <h3>
          Cocok dipasangkan dengan
          ${bundle.main}
        </h3>

        <div class="bundle-products">

          ${bundle.items.map(item=>`
            <div class="bundle-item">
              ${item}
            </div>
          `).join("")}

        </div>

      </div>

    `;

  });

}