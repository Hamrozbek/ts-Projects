interface ProductType {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    images: Array<string>;
}
interface CategoryType {
    name: string;
    slug: string;
}

let elProductList: Element | null = document.querySelector(".list");
let elCategoryList: Element | null = document.querySelector(".category-list");
let elMobileCategoryList: Element | null = document.querySelector("#mobile-category-list");

if (elProductList && elCategoryList) {
    elProductList.innerHTML = "Loading...";
    elCategoryList.innerHTML = "Loading...";
}

async function getAll(api: string) {
    const res = await fetch(api);
    const data = await res.json();
    return data;
}

// hamburger menyu
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const closeBtn = document.getElementById("close-btn");

menuBtn?.addEventListener("click", () => {
    mobileMenu?.classList.remove("hidden");
});
closeBtn?.addEventListener("click", () => {
    mobileMenu?.classList.add("hidden");
});

// product va categorylarni olish
getAll("https://dummyjson.com/products").then((res) => getProducts(res));
getAll("https://dummyjson.com/products/categories").then(res => getCategoryProduct(res));

function getProducts(list: { products: ProductType[] }) {
    if (elProductList) elProductList.innerHTML = "";
    list.products.map((item: ProductType) => {
        let elItem: HTMLLIElement = document.createElement("li");
        elItem.innerHTML = `
            <div class="max-w-[300px] border-[1px] border-white rounded-md overflow-hidden text-white">
                <img class="mb-1 max-w-[280px] max-h-[260px] mt-2 mx-auto border-b" 
                     src="${item.images[0]}" 
                     alt="product img" width="300" height="260"/>
                <div class="px-2 pb-2">
                    <h2 class="font-bold mb-[5px] line-clamp-1 text-[22px] border-b">${item.title}</h2>
                    <p class="font-medium line-clamp-2 mb-[5px]">${item.description}</p>
                    <div class="flex items-center justify-between">
                        <strong>${item.category}</strong>
                        <strong>$${item.price}</strong>
                    </div>
                </div>
            </div>
        `;
        elProductList?.appendChild(elItem);
    });
}

function getCategoryProduct(list: CategoryType[]) {
    if (elCategoryList) elCategoryList.innerHTML = "";
    if (elMobileCategoryList) elMobileCategoryList.innerHTML = "";

    // DESKTOP uchun (11 ta)
    list.slice(0, 11).map((item: CategoryType) => {
        let elButton: HTMLButtonElement = document.createElement("button");
        elButton.textContent = item.name;
        elButton.classList = "p-[5px] cursor-pointer rounded-md duration-300 hover:scale-[1.1] border-[1px] border-white text-[15px] text-white font-semibold";
        elCategoryList?.appendChild(elButton);

        elButton.addEventListener("click", () => {
            if (elProductList) elProductList.innerHTML = "Loading...";
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
        });
    });

    // MOBILE uchun (6 ta)
    list.slice(0, 6).map((item: CategoryType) => {
        let elMobileBtn: HTMLButtonElement = document.createElement("button");
        elMobileBtn.textContent = item.name;
        elMobileBtn.classList = "p-[5px] border border-white w-[200px] rounded-md hover:bg-white/20";
        elMobileCategoryList?.appendChild(elMobileBtn);

        elMobileBtn.addEventListener("click", () => {
            if (elProductList) elProductList.innerHTML = "Loading...";
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
            mobileMenu?.classList.add("hidden"); // menyu yopiladi
        });
    });
}

