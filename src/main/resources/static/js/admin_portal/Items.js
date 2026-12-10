const availablBtn = document.getElementById('availablBtn');
const outofStockBtn = document.getElementById('outofStockBtn');

availablBtn.addEventListener('click', function () {
    this.classList.toggle('active');
    outofStockBtn.classList.toggle('active')
});

function openItemInsertForm() {
    const itemInsertForm = document.getElementById("second-row");
    itemInsertForm.style.display = "block";
}

function closeItemInsertForm() {
    const itemInsertForm = document.getElementById("second-row");
    itemInsertForm.style.display = "none";
}

//show what are available items
async function showItems(){

   try {
        let responseForShowAllItems = await fetch("/item/showAllItems");
            if( !responseForShowAllItems.ok){
                throw new Error("Failed to fetch items");
            }

            let finalResponseForShowAllItems = await responseForShowAllItems.json();

            console.log(finalResponseForShowAllItems);

            let tableRowsForShowingAvailbaleItems = "";

            finalResponseForShowAllItems.forEach(item => {
                tableRowsForShowingAvailbaleItems +=  `<tr>
                                                    <td><a href="#" onclick="openItemEditForm('${item.item_id}')"><b>${item.item_id}</b></a></td>
                                                        <td>${item.item_name}</td>
                                                        <td>${item.item_quantity}</td>
                                                        <td>${item.item_price}</td>
                                                        <td>${item.item_sold_count}</td>
                                                                                         </tr>`
            })

            let tablebody = document.getElementById("show-all-items-table-body");
            tablebody.innerHTML = tableRowsForShowingAvailbaleItems;

   } catch (error) {
        console.log(error);
   }
};

showItems();

//sending new item to the back
document.getElementById("item-insert-form").addEventListener("submit", function(e){

    e.preventDefault(); //stoping Relod the page

    let item_thumbnail_img = document.getElementById("thumbnail-img");
    let item_detail_img1 = document.getElementById("detail-img01");
    let item_detail_img2 = document.getElementById("detail-img02");

    let fileForThumbnailImg = item_thumbnail_img.files[0];
    let fileForDetailImg1 = item_detail_img1.files[0];
    let fileForDetailImg2 = item_detail_img2.files[0];


    let addingDTO = {
        item_name : document.getElementById("item-name").value,
        brand_item_id :document.getElementById("brand-item-id").value,
        item_quantity : document.getElementById("item-quantity").value,
        item_price : document.getElementById("item-price").value,
        item_sold_count : document.getElementById("item-sold-count").value,
        item_thumbnailimg_name : document.getElementById("thumbnail-img-name").value,
        item_detail_img1_name : document.getElementById("detail-img01-name").value,
        item_detail_img2_name : document.getElementById("detail-img02-name").value
    };


   console.log(addingDTO);

   let sendingDataForInsertingProduct = new FormData();

    sendingDataForInsertingProduct.append("addingDTO", new Blob([JSON.stringify(addingDTO)], { type: "application/json" }));
    sendingDataForInsertingProduct.append("fileForThumbnailImg", fileForThumbnailImg);
    sendingDataForInsertingProduct.append("fileForDetailImg1", fileForDetailImg1);
    sendingDataForInsertingProduct.append("fileForDetailImg2", fileForDetailImg2);


    async function insertItemData() {
        try {
                const insert_item_response = await fetch("/item/addProductOnTrendingItems", {
                                                     method :"POST",
                                                     credentials: "include",
                                                     body: sendingDataForInsertingProduct
                                                 });
                if(!insert_item_response.ok) {
                    console.log(insert_item_response);
                    throw new Error(`Http Error : ${insert_item_response.status}`);
                }

                setTimeout(() => {
                        let succeddItem_name = item_name;
                        document.getElementById("submit-result").style.display = block;
                        document.getElementById("messageforAddingItem").innerHTML = result + " " + succeddItem_name;
                    },3000)

                document.getElementById("submit-result").style.display = none;

                        document.getElementById("trendingItemsInsertingForm").reset();
                        thumbanail_img_preview.src="";
                        detail_img01_preview.src="";
                        detail_img02_preview.src="";
            }catch (error) {
                console.error("Poduct insertion failed", error);
                const failedItem_name = item_name;
                document.getElementById("messageforAddingItem").innerHTML =  error.status + " " + failedItem_name + " insertion failed...";
            }
    }

    insertItemData();
});

document.querySelectorAll('.item-insert-form input[type="file"]').forEach((input) => {
    input.addEventListener('change', function () {
        const preview = this.closest('.position-relative').querySelector('.image-preview');
        const file = this.files[0];
        const previousUrl = preview.dataset.objectUrl;

        if (previousUrl) {
            URL.revokeObjectURL(previousUrl);
            delete preview.dataset.objectUrl;
        }

        if (!file || !file.type.startsWith('image/')) {
            preview.removeAttribute('src');
            preview.classList.remove('is-visible');
            return;
        }

        const imageUrl = URL.createObjectURL(file);
        preview.src = imageUrl;
        preview.dataset.objectUrl = imageUrl;
        preview.classList.add('is-visible');
    });
});
