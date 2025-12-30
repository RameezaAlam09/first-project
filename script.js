const mobiles = [
    { name: "iPhone 13", price: 220000 },
    { name: "Samsung Galaxy S22", price: 180000 },
    { name: "Oppo Reno 8", price: 95000 }
];

const mobileList = document.getElementById("mobileList");

mobiles.forEach(mobile => {
    const div = document.createElement("div");
    div.className = "mobile";

    div.innerHTML = `
        <h3>${mobile.name}</h3>
        <p>Price: Rs. ${mobile.price}</p>
        <button onclick="buyMobile('${mobile.name}')">Buy Now</button>
    `;

    mobileList.appendChild(div);
});

function buyMobile(name) {
    alert(`You selected ${name}. Thank you for your purchase!`);
}
