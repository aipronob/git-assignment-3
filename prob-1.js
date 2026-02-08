/*
Discount Discount Discount

*/ 

const currentPrice = '1500';
const discount = 20;

function newPrice(currentPrice, discount) {
if (typeof currentPrice !== 'number' || typeof discount !== 'number') {
  return "Invalid";
}

else if (discount < 0 || discount > 100) {
  return "Invalid";
}
else {

    const finalPrice = currentPrice - ((currentPrice * discount) / 100);
    return finalPrice.toFixed(3);
}
}
console.log(newPrice(currentPrice, discount));
