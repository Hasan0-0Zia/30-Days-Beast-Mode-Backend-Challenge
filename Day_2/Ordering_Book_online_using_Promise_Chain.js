function placeOrder(){
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Order placed")
        }, 500);
    });
}

function processPayment(message){
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`${message} -> Payment processed`)
        }, 500);
    });
}

function shipOrder(message){
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`${message} -> Order Shipped`);
        }, 500);
    });
}

placeOrder()
    .then(result => processPayment(result))
    .then(result => shipOrder(result))
    .then(result => console.log(result))
    .catch(error => console.log("Error:", error));