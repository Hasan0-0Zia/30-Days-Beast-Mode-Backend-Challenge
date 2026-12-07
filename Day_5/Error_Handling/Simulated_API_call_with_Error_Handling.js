async function fetchUserData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;

            if(success){
                resolve({
                    id: 123,
                    name: "John Doe"
                });
            }
            else{
                reject("Failed to fetch user date.");
            }
        }, 50);
    });
}

// Async/Await version
async function getUserData_Async_Await(){
    try{
        const userData = await fetchUserData();

        console.log("Async/Await → User data:", userData);
    }
    catch(error){
        console.error("Async/Await → Error fetching user data:", error);
    }
}

// Promise .then/.catch version
function getUserData_Promise(){
    fetchUserData()
        .then(userData => {
            console.log("Promise → User data:", userData);
        })
        .catch(error => {
            console.error("Promise → Error fetching user data:", error);
        });
}

// Callback-based simulation
function fetchUserData_Callback(callback){
    setTimeout(() => {
        const success = Math.random > 0.5;

        if(success){
            callback(null, {
                id: 123,
                name: "John Doe"
            });
        }
        else{
            callback("Failed to fetch user data.", null);
        }
    }, 50);
}

function getUserData_Callback(){
    fetchUserData_Callback((error, result) => {
        if(error){
            console.error("Callback → Error:", error);
        }
        else{
            console.log("Callback → Result:", result);
        }
    });
}

getUserData_Async_Await();
getUserData_Promise();
getUserData_Callback();