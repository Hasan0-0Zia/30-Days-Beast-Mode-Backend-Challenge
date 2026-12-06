async function fetchSinglePost() {
    const postURL = 'https://jsonplaceholder.typicode.com/posts/1';

    try {
        // Your code here:
        // 1. Fetch the data from the URL.
        // 2. Parse the response as JSON.
        // 3. Log the 'title' property of the resulting object.
        const response = await fetch(postURL);
        const post = await response.json();

        console.log("Post title:", post.title);

    } catch (error) {
        console.error('Error fetching the post:', error);
    }
}

// Call the function to run your code
fetchSinglePost();
