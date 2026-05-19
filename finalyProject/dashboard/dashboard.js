if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = '../registerFolder/register.html'; 
}

let localCars = JSON.parse(localStorage.getItem('myGridCars')) || [
    {brand: "porsche", name: "Porsche 911", price: 89000, image: "https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1768995847/evo/2026/01%20Jan/Porsche_911_GTS_evo_05_pldrps.jpg"},
    {brand: "bmw", name: "BMW M5", price: 45000, image: "https://hips.hearstapps.com/hmg-prod/images/2025-bmw-m5-115-671a7a8e94c11.jpg?crop=0.744xw:0.630xh;0.128xw,0.267xh&resize=2048:*"}
];

const tableBody = document.getElementById('dash-table-body');
const carForm = document.getElementById('carForm');
const submitBtn = document.getElementById('formSubmitBtn');
const editIndexInput = document.getElementById('editIndex');

function renderTable() {
    tableBody.innerHTML = "";
    localCars.forEach((car, index) => {
        let row = `
            <tr>
                <td><img src="${car.image}" width="60" style="border-radius:4px;"></td>
                <td>${car.brand.toUpperCase()}</td>
                <td>${car.name}</td>
                <td>$${Number(car.price).toLocaleString()}</td>
                <td>
                    <button class="action-btn edit-btn" data-id="${index}">შეცვლა</button>
                    <button class="action-btn delete-btn" data-id="${index}">წაშლა</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML = tableBody.innerHTML + row;
    });
    localStorage.setItem('myGridCars', JSON.stringify(localCars));
}

carForm.addEventListener('submit', (naxva) => {
    naxva.preventDefault();
    const brand = document.getElementById('carBrand').value;
    const name = document.getElementById('carName').value;
    const price = document.getElementById('carPrice').value;
    const image = document.getElementById('carImage').value;
    const editIndex = editIndexInput.value;

    const newCarObj = new Car(brand, name, price, image);

    if (editIndex === "") {
        localCars.push(newCarObj);
    } else {
        localCars[editIndex] = newCarObj;
        editIndexInput.value = "";
        submitBtn.innerText = "დამატება";
    }

    carForm.reset();
    renderTable();
});

tableBody.addEventListener('click', (indexx) => {
    const index = indexx.target.getAttribute('data-id');
    if (indexx.target.classList.contains('delete-btn')) {
        localCars.splice(index, 1);
        renderTable();
    }
    if (indexx.target.classList.contains('edit-btn')) {
        const car = localCars[index];
        document.getElementById('carBrand').value = car.brand;
        document.getElementById('carName').value = car.name;
        document.getElementById('carPrice').value = car.price;
        document.getElementById('carImage').value = car.image;
        editIndexInput.value = index;
        submitBtn.innerText = "განახლება";
    }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    window.location.href = '../MainFolder/FinallyProject.html';
});

renderTable();