function calculateTotal (subTotal, tax) {
    return subTotal + tax;
}

var order1;
var order2;
var order3;

order1 = calculateTotal(10, 0.5);
order2 = calculateTotal(20, 1);
order3 = calculateTotal(30, 1.5);

console.log(order1);
console.log(order2);
console.log(order3);