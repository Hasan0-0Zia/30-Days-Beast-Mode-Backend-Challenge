function fetchWeather(city) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;

            if (success) {
                resolve({ 
                    city, 
                    temp: "30°C", 
                    condition: "Sunny" 
                });
            } else {
                reject(`Error: Could not fetch weather for ${city}`);
            }
        }, 50);
    });
}

async function getWeatherAsync(city) {
    try{
        const result = await fetchWeather("Delhi");

        console.log("Async/Await:", result);
    }
    catch(error){
        console.error("Async/Await Error:", error);
    }
}

function getWeatherPromise(city) {
    fetchWeather(city)
        .then(result => {
            console.log("Promise:", result);
        })
        .catch(error => {
            console.error("Promise Error:", error);
        });
}

// 3️⃣ Using callback style
function fetchWeatherWithCallback(city, callback) {
    setTimeout(() => {
        const success = Math.random() > 0.5;
        // write callback conditions to return the output

        if(success){
            callback(null, { 
                city, 
                temp: "30°C", 
                condition: "Sunny" 
            });
        }
        else{
            callback(`Error: Could not fetch weather for ${city}`, null);
        }
    }, 50);
}

function getWeatherCallback(city) {
    fetchWeatherWithCallback(city, (error, result) => {
        if(error){
            console.error("Callback Error:", error);
        }
        else{
            console.log("Callback:", result);
        }
    });
}


getWeatherAsync("Delhi");
getWeatherPromise("Mumbai");
getWeatherCallback("Bangalore");
