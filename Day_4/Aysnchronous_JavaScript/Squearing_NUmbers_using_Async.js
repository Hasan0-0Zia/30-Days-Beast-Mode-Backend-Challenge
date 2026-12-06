function squareNumbers(numbers, callback, finalCallback){
    const squareNumbers = [];
    let countNumbers = 0, len = numbers.length;

    if(len === 0){
        finalCallback(squareNumbers);

        return;
    }

    for(let i = 0;i < len;i++){
        setTimeout(function (){
            let square = numbers[i] * numbers[i];

            callback(numbers[i], square);
            squareNumbers.push(square);
            countNumbers++;

            if(countNumbers == len){
                finalCallback(squareNumbers);
            }
        }, Math.random() * 1500);
    }
}

const numbers = [1, 2, 3, 4, 10, 12];

squareNumbers(numbers,
    function (origialNumber, squareNumber){
        console.log(`Squared number of ${origialNumber}: ${squareNumber}`);
    },

    function(squareNumberList){
        console.log(`All square numbers: ${squareNumberList}`);
    }
);