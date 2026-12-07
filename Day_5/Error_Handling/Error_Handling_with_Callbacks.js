function doSomethingAsync(callback) {
  // Simulate an error sometimes
  const randomNum = Math.random();
  if (randomNum > 0.5) {
    setTimeout(() => {
      callback(null, "Success!"); // No error, pass data
    }, 50);
  } else {
    setTimeout(() => {
      callback("Something went wrong!", null); // Pass error, no data
    }, 50);
  }
}

doSomethingAsync(function(err, result) {
  if (err) {
    console.error("Error:", err);
  } else {
    console.log("Result:", result);
  }
});