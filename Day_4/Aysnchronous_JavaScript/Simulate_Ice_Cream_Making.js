function getIngredients() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Ingredients acquired");
    }, 500);
  });
}

function mixIngredients(ingredients) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Ingredients mixed with: " + ingredients);
    }, 500);
  });
}

function freezeMixture(mixedIngredients) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Ice cream frozen! using: " + mixedIngredients);
    }, 500);
  });
}

function addToppings(frozenIceCream) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("Ice cream with toppings: " + frozenIceCream);
      }, 500);
    });
  }

// Your code starts here: Create the Promise chain that calls these functions in order.
getIngredients()
    .then((ingredients) => {
        console.log("1. Step complete:", ingredients);

        return mixIngredients(ingredients);
    })
    .then((mixedIngredients) => {
        console.log("2. Step complete:", mixedIngredients);

        return freezeMixture(mixedIngredients);
    })
    .then((frozenIceCream) => {
        console.log("3. Step complete:", frozenIceCream);

        return addToppings(frozenIceCream);
    })
    .then((finalProduct) => {
        console.log("4. Final Product: ", finalProduct);
    })
    .catch((error) => {
        console.error('Error in ice cream making process:', error);
    });

console.log("Ice cream making in progress...");