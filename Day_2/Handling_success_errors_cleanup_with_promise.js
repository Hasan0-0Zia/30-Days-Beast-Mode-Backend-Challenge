function fetchUserData(UserId){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(UserId === 1){
                resolve({
                    id: 1,
                    name: "Alice"
                });
            }
            else{
                reject("User not Found");
            }
        }, 1000);
    });
}

fetchUserData(1)
    .then(user => console.log("User fetched:", user))
    .catch(error => console.log("Error:", error))
    .finally(() => console.log("fetch attempt finished"));