(function($) {

    var initSwiper = function(){
        var swiper = new Swiper(".main-swiper",{
            speed: 1500,

                        autoplay: {
                            delay:3000,
                        },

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

function showSearchBox() {
    event.stopPropagation();
    let searchbox = document.getElementById("search-box")
    if(searchbox.style.display === "none") {
        searchbox.style.display ="block";
        searchbox.classList.toggle("active");
    } else {
        searchbox.style.display ="none";
        searchbox.classList.toggle("active");
    }
}

document.addEventListener("click", function(event) {
    const clickedInsideWindow = document.getElementById("search-box").contains(event.target);
    let searchbox = document.getElementById("search-box")
    if(searchbox.classList.contains("active") && !clickedInsideWindow) {
        searchbox.classList.toggle("active");
        searchbox.style.display = "none";
    }

});

function Search(){
    const query = document.querySelector(".search-box input").value;
    alert("Searching for: "+query);
}


fetch("/item/showAllItems")
.then(response => response.json())
.then(data => {

    let productitem = document.getElementById("product-grid");
    let html ="";

    console.log(data)


    data.forEach(item =>{
//<img src="images/product-thumbnails/${item.item_thumbnailimg_name}" class="tab-image">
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

function viewItem(id) {
        //Redirect with ID
        window.location.href = "product/productdetail/" +id;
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

