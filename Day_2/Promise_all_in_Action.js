const fetchUser = new Promise(resolve => {
    setTimeout(() => {
        resolve({
            id: 1,
            name: "Zia"
        })
    }, 1000);
});

const fetchPosts = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject('Failed to fetch posts')
    }, 1500);
});

const fetchComments = new Promise((resolve, reject) =>{
    setTimeout(() => {
        ['Commit 1', 'Commit 2', 'Commit 3']
    }, 500);
});

Promise.all([fetchUser, fetchPosts, fetchComments])
    .then(result => {
        const [user, posts, comments] = result;
        console.log('User:', user);
        console.log('Posts:', posts);
        console.log('Comments:', comments);
    })
    .catch(error => console.log('Error:', error));