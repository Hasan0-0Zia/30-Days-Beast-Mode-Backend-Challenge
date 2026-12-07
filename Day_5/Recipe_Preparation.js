function prepareBread() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Bread prepared!");
    }, 1000); // Simulate preparing bread for 1 second
  });
}

function addFilling() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Filling added!");
    }, 2000); // Simulate adding filling for 2 seconds
  });
}

function wrapSandwich() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Sandwich wrapped!");
    }, 500); // Simulate wrapping for 0.5 seconds
  });
}

async function prepareSandwich() {
    try{
        const _prepareBread = await prepareBread();
        console.log(_prepareBread);

        const _addFilling = await addFilling();
        console.log(_addFilling);

        const _wrapSandwich = await wrapSandwich();
        console.log(_wrapSandwich);

        return "Sandwich is ready to eat!";
    } catch(error){
        console.error("Error:", error);
    }
}

prepareSandwich().then(result => console.log(result));