function getBread(){
    return new Promise(resolve => {
        resolve("Bread ready")
    });
}

function addFilling(message){
    return new Promise(resolve => {
        resolve(`${message} -> Filling added`)
    });
}

function serveSandwich(message){
    return new Promise(resolve => {
        resolve(`${message} -> Sandwich served`)
    });
}


getBread()
    .then(result => addFilling(result))
    .then(result => serveSandwich(result))
    .then(result => console.log(result))
    .catch(error => console.log("Error:", error));


module.exports = {getBread, addFilling, serveSandwich};