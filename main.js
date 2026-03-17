const userMain = document.getElementById("products__wrapper");
const form = document.getElementById("form");
const input = document.getElementById("input");

let products = [];

function renderProducts(data){
    userMain.innerHTML = "";

    data.forEach(element => {
        const li = document.createElement("li");

       li.className = "w-full sm:w-[45%] md:w-[30%] lg:w-[280px] p-4 bg-gray-200 rounded-xl flex flex-col mt-[20px]";

    li.innerHTML = `
    <div class="bg-[#F8FAFC] p-[24px] sm:p-[40px] md:p-[64px] rounded-2xl">
    <img src="${element.image}" class="h-[150px] sm:h-[180px] md:h-[200px] object-contain mx-auto">
    </div>
    
    <div class="flex text-[#94A3B8] font-bold text-[12px] gap-1 mb-2 mt-2">
    <img src="./images/Container.svg">
    <h2>${element.rating.rate}</h2>
    <h2>(${element.rating.count})</h2>
    </div>
    
    <h2 class="text-[#1E293B] text-[14px] sm:text-[16px] font-bold w-full">${element.title}</h2>
    
    <p class="mt-2 text-[#1E293B] text-[20px] sm:text-[24px] font-bold w-full">$${element.price}</p>
    
    <div class="flex justify-center items-center gap-2 bg-[#F1F5F9] rounded-full mt-[20px] py-[10px]">
    <img class="w-[17px]" src="./images/Container (1).svg">
    <button class="text-[14px] sm:text-[16px] text-[#0F172A] font-bold">Add to Cart</button>
    </div>
`;

        userMain.appendChild(li);
    });
}

function getProducts(){
    fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        products = data; 
        renderProducts(products);
    });
}

getProducts();

form.addEventListener("submit", (e) =>{
    e.preventDefault();

    const inputValue = input.value.toLowerCase().trim();

    if(!inputValue){
        renderProducts(products);
        return;
    }

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(inputValue)
    );

    renderProducts(filteredProducts);

    userMain.scrollIntoView({ behavior: "smooth" });
});


function filterProducts(category) {
    let filtered;

    if(category === 'all'){
        filtered = products; 
    } else {
        filtered = products.filter(product => product.category.toLowerCase() === category.toLowerCase());
    }

    renderProducts(filtered);
    userMain.scrollIntoView({ behavior: "smooth" });
}

window.onload = function() {
    const authBtn = document.getElementById('auth-btn');
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn === 'true') {
        authBtn.innerText = 'Chiqish';
    } else {
        authBtn.innerText = 'Log In';
    }
};


function handleAuthAction() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn === 'true') {
        localStorage.removeItem('isLoggedIn');
        alert("Siz tizimdan chiqdingiz");
        location.reload(); 
    } else {
        window.location.href = 'login.html';
    }
}