const products = [
	{
		quantity: 1,
		productId: 46016,
		priceFromBooking: false,
		price: 2499,
		imageUrl:
			"https://s3.zoommer.ge/site/37dc0ac8-23eb-45eb-ba09-7c7db4eca1be_Thumb.png",
		productName: "OnePlus 13 5G 16/512GB Arctic Grey",
		previousPrice: 2699,
		gifts: [],
	},
	{
		quantity: 1,
		productId: 52400,
		priceFromBooking: false,
		price: 1399,
		imageUrl:
			"https://s3.zoommer.ge/site/f0bc69e2-f739-4b4d-b824-fb5225ccd6c1_Thumb.jpeg",
		productName: "Xiaomi Poco X8 Pro Max 5G 12/256GB Black",
		previousPrice: null,
		gifts: [],
	},
	{
		quantity: 1,
		productId: 52090,
		priceFromBooking: false,
		price: 3599,
		imageUrl:
			"https://s3.zoommer.ge/site/6f981cae-17ab-49fd-9e50-655bd365f5d5_Thumb.jpeg",
		productName: "Samsung Galaxy S26 Ultra S948 5G 12/256GB Sky Blue",
		previousPrice: null,
		gifts: [],
	},
];

// let quantityForHtml = 10;

// let quantityForCalculations = ++quantityForHtml;

// console.log(quantityForHtml); // 11
// console.log(quantityForCalculations); // 11

let phoneCount = 10;
const phonePrice = products[0].price;

phoneCount = phoneCount - 1;
phoneCount++;

// phoneCount *= 10;

// console.log(phonePrice > 1000); // 10

let totalPrice = phonePrice * phoneCount;
// phoneCount > 3 && phonePrice > 3000

// phoneCount > 5 || phonePrice > 10000

const firstProduct = products[2];

// if (phonePrice >= 200) {
// 	console.log("This phone is expensive");
// 	totalPrice *= 0.9; // Apply a 10% discount
// }

// if (
// 	firstProduct.previousPrice &&
// 	firstProduct.price < firstProduct.previousPrice
// ) {
// 	console.log("This phone is on sale", firstProduct.productName);
// } else {
// 	console.log(
// 		"!!!!!!!!!   This phone is not on sale",
// 		firstProduct.productName,
// 	);
// }

let discount = 0;
if (totalPrice < 500) {
	// console.log("no discount");
	discount = 0;
} else if (totalPrice >= 500 && totalPrice < 1000) {
	discount = 0.05;
	// console.log("discount applied, 5%", totalPrice * 0.95);
} else if (totalPrice >= 1000 && totalPrice < 2000) {
	discount = 0.07;
	// console.log("discount applied, 7%", totalPrice * 0.93);
} else {
	discount = 0.1;
	// console.log("discount applied, 10%", totalPrice * 0.9);
}

// console.log("total price before discount", totalPrice);
// console.log(
// 	"total price after discount",
// 	discount,
// 	totalPrice * (1 - discount),
// );

// console.log("after if");

let deliveryPrice = 0;
const city = "Tbilisi";

// switch (city) {
// 	case "Tbilisi": //city === "Tbilisi"
// 		deliveryPrice = 5;
// 		console.log("Delivery price for Tbilisi is", deliveryPrice);
// 		break;
// 	case "Batumi":
// 		deliveryPrice = 7;
// 		console.log("Delivery price for Batumi is", deliveryPrice);
// 		break;
// 	case "Rustavi":
// 	case "Gori":
// 		deliveryPrice = 8;
// 		console.log("Delivery price for Rustavi and Gori is", deliveryPrice);
// 		break;
// 	default:
// 		deliveryPrice = 10;
// 		console.log("Delivery price for other cities is", deliveryPrice);
// 		break;
// }

// console.log("Delivery price for", city, "is", deliveryPrice);

// if (totalPrice < 10000) {
// 	deliveryPrice = 10;
// } else {
// 	deliveryPrice = 0;
// }
// deliveryPrice = totalPrice < 10000 ? 10 : 0;

// totalPrice > 0
// 	? console.log("Total price is", totalPrice)
// 	: console.log("Total price is not available");

for (let i = 0; i < products.length; i++) {
	// console.log("hello from for loop", i);
	// console.log("Product image:", products[i].imageUrl);

	if (products[i].price < 3000) {
		console.log("This product is expensive", products[i].productName);
		break;
	}

	console.log("This product is", products[i].productName);
}

// console.log("after for loop");

let j = 0;
while (j < 5) {
	// console.log("hello from while loop", j);
	j++;
}

// console.log("after while loop");

// let a = 0;
// do {
// 	console.log("hello from do while loop", a);
// 	a++;
// } while (a < 5);

// console.log("after do while loop");
