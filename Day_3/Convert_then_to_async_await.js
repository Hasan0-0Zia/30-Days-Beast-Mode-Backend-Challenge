// function getUserPost() {
//     fetch('https://jsonplaceholder.typicode.com/posts/1')
//         .then(response => response.json())
//         .then(post => {
//             console.log('Post:', post);
//             // Now fetch the user who wrote the post
//             return fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`);
//         })
//         .then(response => response.json())
//         .then(user => {
//             console.log('User:', user);
//         })
//         .catch(error => {
//             console.error('An error occurred:', error);
//         });
// }

async function getUserPost() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const post = await response.json();

        console.log("Post:", post);

        const response2 = await fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`);
        const user = response2.json();

        console.log("User:", user);
    }
    catch(error){
        console.error("An error occured:", error);
    }
}


getUserPost();
