function getUserPost() {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => response.json())
        .then(post => {
            console.log('Post:', post);
            // Now fetch the user who wrote the post
            return fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`);
        })
        .then(response => response.json())
        .then(user => {
            console.log('User:', user);
        })
        .catch(error => {
            console.error('An error occurred:', error);
        });
}

getUserPost();