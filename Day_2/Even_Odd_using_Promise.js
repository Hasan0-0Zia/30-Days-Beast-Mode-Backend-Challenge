function checkEven(number){
    return new Promise((resolve, reject) => {
        if(number % 2 === 0){
            resolve(`${number} is even`);
        }
        else reject(`${number} is odd`);
    });
}

const inputNumber = 8; // change to test

checkEven(inputNumber)
    .then(result => console.log(result))
    .catch(error => console.error(error))
    .finally(() => console.log("check complete"));
	

module.exports = { checkEven };
