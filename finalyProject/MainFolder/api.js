class Car {
    constructor(brand, name, price, image) {
        this.brand = brand;
        this.name = name;
        this.price = Number(price);
        this.image = image;
    }
}

async function getCarsFromAPI() {
    try {
        const jsonText = `[
            {"brand": "porsche", "name": "Porsche 911", "price": 89000, "image": "https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1768995847/evo/2026/01%20Jan/Porsche_911_GTS_evo_05_pldrps.jpg"},
            {"brand": "bmw", "name": "BMW M5", "price": 45000, "image": "https://hips.hearstapps.com/hmg-prod/images/2025-bmw-m5-115-671a7a8e94c11.jpg?crop=0.744xw:0.630xh;0.128xw,0.267xh&resize=2048:*"}
        ]`;
        const API_URL = "data:application/json;charset=utf-8," + encodeURIComponent(jsonText);
        
        const response = await fetch(API_URL);
        
        if (response.status !== 200) {
            throw "ერორი";
        }
        
        return await response.json();
    } catch (error) {
        throw error;
    }
}