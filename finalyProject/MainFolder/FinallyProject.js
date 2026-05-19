let carsData = [];

const carsContainer = document.getElementById('cars-container');
const brandSelect = document.getElementById('brand-select');
const priceInput = document.getElementById('price-input')
const searchBtn = document.querySelector('.filter-box button');
const loader = document.getElementById('loader');

async function fetchCars() {
    try {
        if (loader) loader.style.display = "block";
        carsData = await getCarsFromAPI();
        showCarss(carsData);
    } catch (error) {
        carsContainer.innerHTML = "<p style='color: #ff3838; text-align: center; width: 100%;'>შეცდომაა მოხდა მონაცემების ჩატვირთვისას! გამოასწორე</p>"
    } finally {
        if (loader) loader.style.display = "none";
    }
}

function showCarss(carsArray) {
    carsContainer.innerHTML = "";
    carsArray.forEach(function(car) {
        let carCard = `
            <div class="car-card">
                <div class="image-container">
                    <img src="${car.image}" alt="${car.name}">
                </div>
                <div class="car-info">
                    <h3>${car.name}</h3>
                    <div class="car-footer">
                        <span class="price">$${car.price.toLocaleString()}</span>
                        <button class="view-btn">ნახვა</button>
                    </div>
                </div>
            </div>
        `
        carsContainer.innerHTML = carsContainer.innerHTML + carCard;
    })
}

function filtcars() {
    const selectedBrand = brandSelect.value;
    const maxPrice = Number(priceInput.value);
    let filteredList = [];

    for (let i = 0; i < carsData.length; i++) {
        const car = carsData[i]
        const brandMatch = (selectedBrand === 'all' || car.brand === selectedBrand);
        const priceMatch = (maxPrice === 0 || car.price <= maxPrice)

        if (brandMatch && priceMatch) {
            filteredList.push(car);
        }
    }
    showCarss(filteredList);
}

searchBtn.addEventListener('click', filtcars);
fetchCars();


const addCar = document.getElementById('addCar');
addCar.addEventListener('click', () => {
    window.location.href = '../dashboard/dashboard.html';
});


carsContainer.addEventListener('click', function(event) {
    if (event.target.classList.contains('view-btn')) {
        window.location.href = '../registerFolder/register.html';
    }
});