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

async function pay(productid, amount, quantity){

    console.log(productid, amount, quantity, " order is heading to the payment.")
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
               amount : amount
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

    const repondforAddtoCart =await fetch("/cart/AddtoCart",
    {
        method: "POST",
        credentials: 'include',
        headers: {
            "Content-Type" : "application/json",
            "Authorization" : tokenforAddtoCart
        },
        body: JSON.stringify({
            product_id : itemIdforAddtoCart,
            quantity : itemQuantityforAddtoCart
        })
    });
    const result  = await repondforAddtoCart.text();
    console.log(result);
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
                <div class="col">
                    <div class="product-item" onclick="viewItem(${item.item_id})">
                        <figure>
                            <a href="#">
                                <img src="/images/product_thumbnail_images/${item.item_thumbnailimg_name}.png" class="tab-image">
                            </a>
                        </figure>
                        <span id="itemID" class="itemID">${item.item_id}</span>
                        <h3>${item.item_name}</h3>
                        <span class="qty">${item.item_quantity}pcs</span>
                        <span class="price">${item.item_price}/=</span>


                    </div>
                </div>
            `;
    })
    productitem.innerHTML = html;
})

document.getElementById("addtocart-btn").addEventListener("click", async function(e) {
    e.preventDefault();
    let btn = this;
    btn.innerText = "Processing...";
    btn.style.pointerEvents = "none";

    try {
        if(!localStorage.getItem("jwt")){
            loginerrormessagePurchse.style.display = "block";
        }else{

            let itemIdforAddtoCart = document.getElementById("ProductId").textContent;
            let itemQuantityforAddtoCart = document.getElementById("quantity-no").value;
            await addtocart();
        }
    }catch (err){
        console.error(err);
    }

})

document.getElementById("purchaseButton").addEventListener("click", async function(e) {
    e.preventDefault();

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
            btn.disable = false;gb
            btn.innerText ="Purchase";
            document.getElementById("loginerrormessageAddToCart").style.display = "block";
        }else{
            console.log("JWT exists and forwading to the payment");

            const productid =document.getElementById("ProductId").textContent;
            const amount = document.getElementById("insert-price").textContent;
            const quantity = document.getElementById("quantity-no").value;

            //getting USD dollar price
            const newAmountInUSD = await lkrToUSD(amount, "LKR");

            await pay(productid, newAmountInUSD, quantity);
        }

    }catch (err) {
        console.error(err);
        btn.innerText ="Purchase";
        btn.style.pointerEvents =" auto";
    }
    btn.innerText ="Purchase";
    document.getElementById("loginerrormessageAddToCart").style.display = "block";
})

