//in the name of God

const costumer = { name: "ali", balance: 300000, memberShip: true };
const ticketPrice = [80000, 120000];
const ticketAdualt = 2;
const ticketKid = 1;
const resevePrice = 0;

const costumerName = costumer.name || "Guest";
console.log("Dear :", costumerName);
console.log("kids ticket price : ", ticketPrice[0]);
console.log("And Adualt ticket Price : ", ticketPrice[1]);

const discount = costumer.memberShip || ticketAdualt + ticketKid >= 4 ? 0.9 : 1;
console.log("your discount is : ", discount);

const buytickets = ticketPrice[0] * ticketKid + ticketPrice[1] * ticketAdualt;
console.log(" buys before Discount : ", buytickets);
const totalbuys = buytickets * discount;
console.log(" buys after Discount : ", totalbuys);

const reserveP = resevePrice ?? 15000;

console.log(reserveP);

const finalPrice = totalbuys + reserveP;
console.log("your final buys : ", finalPrice);
const ticketBuy = ticketAdualt + ticketKid;
const canBuy = ticketBuy > 0 && costumer.balance >= finalPrice;

console.log(canBuy ? "Purchase successful" : "Purchase failed");
console.log("Total tickets:", ticketBuy);
console.log("Discount amount:", buytickets - totalbuys);
