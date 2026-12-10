(function($) {

    var initSwiper = function(){
        var swiper = new Swiper(".main-swiper",{
            speed:500,
            pagination: {
                el: ".swiper-pagination",
                clickable :true,
            }
        });

    var brand_swiper = new Swiper(".category-carousel", {
        slidesPerView: 6,
        slidesBetween: 30,
        speed: 500,
        navigation: {
            nextEl: ".category-carousel-next",
            prevEl: ".category-carousel-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            991: {
                slidesPerView: 4,
            },
            1500: {
                slidesPerView: 6,
            },
        }
    });
}

    initSwiper();
})(jQuery);


const loginerrormessagePurchse =  document.getElementById("loginerrormessagePurchse");

//Increasing Quantity of Product
function increaseAmount(){
    let quantityNow = Number(document.getElementById("quantity-no").value);
    quantityNow += 1;
    document.getElementById("quantity-no").value = quantityNow;
}

//Decrease Quantity of product
function decreaseAmount(){
    let quantityNow =Number(document.getElementById("quantity-no").value);
    quantityNow -= 1;
    if (quantityNow === 0) {
        document.getElementById("quantity-no").value = 1;
    }else {
        document.getElementById("quantity-no").value = quantityNow;
    }
}

//Just to delay process...
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function lkrToUSD(amountInLKR, targetCurrency) {
    const usdRates =  await fetch("https://open.er-api.com/v6/latest/USD");

    if(!usdRates.ok) {
        console.log("Error in usdrates.")
        console.error("Http Error! Status: ${usdRates.status} ${usdRates.statusText}");
    }

    const data = await usdRates.json();
    const rate = data?.rates?.[targetCurrency];
    const amountInUSD = amountInLKR/rate;
    console.log("Amount in USD is : ", amountInUSD);
    return amountInUSD;
}

async function pay(productid, amount, quantity, selectedsize){

    console.log(productid, amount, quantity, selectedsize, " order is heading to the payment.")
    const csrfToken = document.querySelector(
            'meta[name="_csrf"]'
        ).content;
    await sleep(3000);

    const res = await fetch("/api/payment/checkout", {
        method : "POST",
        credentials: 'include',
        headers: {
            "Content-Type": "application/json",
            "X-CSRF-TOKEN" : csrfToken
        },
        body: JSON.stringify({
               productid: productid,
               quantity:quantity,
               amount : amount,
               size : selectedsize
        })
    });

    if(!res.ok) {
        throw new Error('Http Error! Status : ${res.status} (${res.statusText})');
    }
    const url  = await res.text();
    window.location.href = url;
}

async function addtocart(itemIdforAddtoCart, itemQuantityforAddtoCart){

    console.log(itemIdforAddtoCart);
    console.log(tokenforAddtoCart);
    console.log(itemQuantityforAddtoCart);

    const csrfToken = document.querySelector(
                'meta[name="_csrf"]'
            ).content;
        await sleep(2000);

    });
    const result  = await repondforAddtoCart.text();
    console.log(result);
    const repondforAddtoCart =await fetch("/cart/AddtoCart",
    {
        method: "POST",
        credentials: 'include',
        headers: {
            "Content-Type" : "application/json",
            "X-CSRF-TOKEN" : csrfToken
        },
        body: JSON.stringify({
            product_id : itemIdforAddtoCart,
            quantity : itemQuantityforAddtoCart
        })
}


function Search(){
    const query = document.querySelector(".search-box input").value;
    alert("Searching for: "+query);
}

document.addEventListener("DOMContentLoaded", function() {
    const token = localStorage.getItem("jwt");
    const indicator = document.getElementById("login-indicator");

    if(token) {
        indicator.style.display = "block";
    }else {
        indicator.style.display = "none";
    }
});

fetch("/item/showAllItems")
.then(response => response.json())
.then(data => {

    let productitem = document.getElementById("product-grid");
    let html ="";

    console.log(data)


    data.forEach(item =>{

        html += `
                <div class="col product-item-column" id="product-item-column">
                    <div class="product-item" onclick="viewItem(${item.item_id})">
                        <figure>
                            <a href="#">
                                <span class="add-to-cart-button"><i class="bi bi-cart"></i></span>
                                <img src="images/product_thumbnail_images/${item.item_thumbnailimg_name}.png" class="tab-image">
                            </a>
                        </figure>
                        <div class="item-content-part">
                            <span class="sku">${item.item_id}</span>
                            <div class="desc-box description">${item.item_name}</div>
                            <span class="discount" id="discount">10% off</span>
                            <span class="price">Rs.<span>${item.item_price}</span>.00</span>
                            <br>
                            <span>
                              <span><i class="bi bi-star-fill partial-star" style="--fill: 40%;">4.3</i></span> |
                              <span>100+ Sold |</span>
                              <span class="qty">${item.item_quantity}pcs</span>
                            </span>
                            <div class="view-item-area">
                              <div class="p-2">View Item.</div>
                            </div>
                        </div>


                    </div>
                </div>
            `;
    })
    productitem.innerHTML = html;
})

document.getElementById("addtocart-btn").addEventListener("click", async function(e) {
    e.preventDefault();
    let btn = this;
    btn.innerText = "Adding to cart...";
    btn.style.pointerEvents = "none";
    btn.disable = true;

    try {
        if(!localStorage.getItem("jwt")){
            loginerrormessagePurchse.style.display = "block";
            btn.innerText = "Add To Cart"
            btn.disable = false;
            document.getElementById("loginerrormessageAddToCart").style.display = "display";
        }else{
            document.getElementById("loginerrormessageAddToCart").style.display = "none";

            const itemIdforAddtoCart = document.getElementById("ProductId").textContent;
            const itemQuantityforAddtoCart = document.getElementById("quantity-no").value;
            await addtocart();
            btn.innerHTML = "Added...☑️"
        }
    }catch (err){
        document.getElementById("loginerrormessageAddToCart").style.display = "block";
        console.error(`Http Error : `, err);
    }

    btn.innerText = "Add To Cart"
    btn.disable = false;
})

document.getElementById("purchaseButton").addEventListener("click", async function(e) {
    e.preventDefault();

    let selectedSize = document.querySelector('input[name="btnradio"]:checked');


    let btn = this;
    btn.innerText = "Processing...";
    btn.disable = true;
    btn.style.pointerEvents = "none";

    try {
    let token = localStorage.getItem("jwt");
        if(token === null){
            document.getElementById("loginerrormessageAddToCart").style.display = "block";
            btn.style.pointerEvents =" auto";
            console.log("No Jwt is present.");
            btn.disable = false;
            btn.innerText ="Purchase";
            document.getElementById("loginerrormessageAddToCart").style.display = "block";
        }else if(selectedSize === null) {
            document.querySelector(".btn-outline-primary").classList.add("attention");
            document.getElementById("question-at-size").style.display="block";
            btn.disable = false;
        }else{
            console.log("JWT exists and forwading to the payment");

            const productid =document.getElementById("ProductId").textContent;
            const amount = document.getElementById("insert-price").textContent;
            const quantity = document.getElementById("quantity-no").value;
            const size = document.querySelector(`label[for="${selectedSize.id}"]`).textContent;

            //getting USD dollar price
            const newAmountInUSD = await lkrToUSD(amount, "LKR");

            await pay(productid, newAmountInUSD, quantity, size);
        }

    }catch (err) {
        console.error(err);
        btn.innerText ="Purchase";
        btn.style.pointerEvents =" auto";
    }
    btn.innerText ="Purchase";
    document.getElementById("loginerrormessageAddToCart").style.display = "none";
})

