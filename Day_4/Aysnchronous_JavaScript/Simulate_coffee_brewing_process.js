function grindBeans(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Ground coffee beans");
        }, 500);
    });
}

function brewCoffee(groundBeans){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Brewed coffee with " + groundBeans);
        }, 500);
    });
}

function addMilk(brewedCoffee){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Coffee with milk" + brewedCoffee);
        }, 500);
    });
}

grindBeans()
    .then((groundBeans) => {
        console.log("1. Beans grounded:", groundBeans);
        return brewCoffee(groundBeans);
    })
    .then((brewedCoffee) => {
        console.log("2. Brewed Coffee:", brewedCoffee);
        return addMilk(brewedCoffee);
    })
    .then((coffeeWithMilk) => {
        console.log("3. Final result:", coffeeWithMilk);
    })
    .catch((error) => {
        console.error("Error:", error);
    });

console.log("Coffee brewing in progress...");