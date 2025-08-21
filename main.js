var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
let elProductsList = document.querySelector(".list");
let elCategoryList = document.querySelector(".category-list");
let elMobileCategoryList = document.querySelector("#mobile-category-list");
let searchInput = document.getElementById("search-input");
let sortSelect = document.getElementById("sort-select");
let allProducts = [];
getAll("https://dummyjson.com/products").then((res) => {
    allProducts = res.products;
    getProducts(res);
});
function renderFilterProducts() {
    var _a, _b, _c;
    let filtered = [...allProducts];
    // qidiruv matni
    const search = (_b = (_a = searchInput === null || searchInput === void 0 ? void 0 : searchInput.value) === null || _a === void 0 ? void 0 : _a.trim().toLowerCase()) !== null && _b !== void 0 ? _b : "";
    if (search) {
        filtered = filtered.filter(item => item.title.toLowerCase().includes(search));
    }
    // sortlash
    const sortVal = (_c = sortSelect === null || sortSelect === void 0 ? void 0 : sortSelect.value) !== null && _c !== void 0 ? _c : "";
    if (sortVal === "asc") {
        filtered.sort((a, b) => a.price - b.price);
    }
    else if (sortVal === "desc") {
        filtered.sort((a, b) => b.price - a.price);
    }
    getProducts({ products: filtered });
}
searchInput === null || searchInput === void 0 ? void 0 : searchInput.addEventListener("input", renderFilterProducts);
sortSelect === null || sortSelect === void 0 ? void 0 : sortSelect.addEventListener("change", renderFilterProducts);
if (elProductsList && elCategoryList) {
    elProductsList.innerHTML = "Loading...";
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
getAll("https://dummyjson.com/products").then((res) => getProducts(res));
getAll("https://dummyjson.com/products/categories").then((res) => getCategoryProduct(res));
function getProducts(list) {
    if (elProductsList)
        elProductsList.innerHTML = "";
    list.products.map((item) => {
        let elItem = document.createElement("li");
        elItem.innerHTML = `
            <div class="max-w-[300px] border-[1px] border-white rounded-md overflow-hidden text-white">
                <img class="mb-1 max-w-[300px] h-[260px] mt-2 mx-auto border-b" src="${item.images[0]}" alt="products img" width="280" hight="250"/>
                <div class="px-2 pb-2">
                    <h2 class="font-bold mb-[5px] line-clamp-1 text-[22px] border-b">${item.title}</h2>
                    <p class="font-medium line-clamp-2 mb-[5px]"> ${item.description}</p>
                    <div class="flex items-center justify-between">
                        <strong>${item.category}</strong>
                        <strong>${item.price}</strong>
                    </div>
                </div>
            </div>
        `;
        elProductsList === null || elProductsList === void 0 ? void 0 : elProductsList.appendChild(elItem);
    });
}
function getCategoryProduct(list) {
    if (elCategoryList)
        elCategoryList.innerHTML = "";
    if (elMobileCategoryList)
        elMobileCategoryList.innerHTML = "";
    list.slice(0, 11).map((item) => {
        let elButton = document.createElement("button");
        elButton.textContent = item.name;
        elButton.classList = "p-[5px] cursor-pointer rounded-md duration-300 hover:scale-[1.1] border-[1px] border-white text-[15px] text-whute font-semibold";
        elCategoryList === null || elCategoryList === void 0 ? void 0 : elCategoryList.appendChild(elButton);
        elButton.addEventListener("click", () => {
            if (elProductsList)
                elProductsList.innerHTML = "Loading...";
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
        });
    });
    list.slice(0, 6).map((item) => {
        let elMobileBtn = document.createElement("button");
        elMobileBtn.textContent = item.name;
        elMobileBtn.classList = "p-[5px] border border-white w-[200px] rounded-md hover:bg-white/20";
        elMobileCategoryList === null || elMobileCategoryList === void 0 ? void 0 : elMobileCategoryList.appendChild(elMobileBtn);
        elMobileBtn.addEventListener("click", () => {
            if (elProductsList)
                elProductsList.innerHTML = "Loading...";
            getAll(`https://dummyjson.com/products/category/${item.slug}`).then(res => getProducts(res));
            mobileMenu === null || mobileMenu === void 0 ? void 0 : mobileMenu.classList.add("hidden");
        });
    });
}
export {};
//# sourceMappingURL=main.js.map