var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let elProductList = document.querySelector(".list");
let elCategoryList = document.querySelector(".category-list");
let elMobileCategoryList = document.querySelector("#mobile-category-list");
if (elProductList && elCategoryList) {
    elProductList.innerHTML = "Loading...";
    elCategoryList.innerHTML = "Loading...";
}
function getAll(api) {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch(api);
        const data = yield res.json();
        return data;
    });
}
// hamburger menyu
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const closeBtn = document.getElementById("close-btn");
menuBtn === null || menuBtn === void 0 ? void 0 : menuBtn.addEventListener("click", () => {
    mobileMenu === null || mobileMenu === void 0 ? void 0 : mobileMenu.classList.remove("hidden");
});
closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => {
    mobileMenu === null || mobileMenu === void 0 ? void 0 : mobileMenu.classList.add("hidden");
});
// product va categorylarni olish
getAll("https://dummyjson.com/products").then((res) => getProducts(res));
getAll("https://dummyjson.com/products/categories").then(res => getCategoryProduct(res));
function getProducts(list) {
    if (elProductList)
        elProductList.innerHTML = "";
    list.products.map((item) => {
        let elItem = document.createElement("li");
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
        elProductList === null || elProductList === void 0 ? void 0 : elProductList.appendChild(elItem);
    });
}
function getCategoryProduct(list) {
    if (elCategoryList)
        elCategoryList.innerHTML = "";
    if (elMobileCategoryList)
        elMobileCategoryList.innerHTML = "";
    // DESKTOP uchun (11 ta)
    list.slice(0, 11).map((item) => {
        let elButton = document.createElement("button");
        elButton.textContent = item.name;
        elButton.classList = "p-[5px] cursor-pointer rounded-md duration-300 hover:scale-[1.1] border-[1px] border-white text-[15px] text-white font-semibold";
        elCategoryList === null || elCategoryList === void 0 ? void 0 : elCategoryList.appendChild(elButton);
        elButton.addEventListener("click", () => {
            if (elProductList)
                elProductList.innerHTML = "Loading...";
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
        });
    });
    // MOBILE uchun (6 ta)
    list.slice(0, 6).map((item) => {
        let elMobileBtn = document.createElement("button");
        elMobileBtn.textContent = item.name;
        elMobileBtn.classList = "p-[5px] border border-white w-[200px] rounded-md hover:bg-white/20";
        elMobileCategoryList === null || elMobileCategoryList === void 0 ? void 0 : elMobileCategoryList.appendChild(elMobileBtn);
        elMobileBtn.addEventListener("click", () => {
            if (elProductList)
                elProductList.innerHTML = "Loading...";
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
            mobileMenu === null || mobileMenu === void 0 ? void 0 : mobileMenu.classList.add("hidden"); // menyu yopiladi
        });
    });
}
export {};
//# sourceMappingURL=main.js.map