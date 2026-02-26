

let fs = require('fs').promises;
// Asynchronously read the file 'sample.txt' using promises
fs.readFile('sample.txt', 'utf8')
    .then(data => {
        // Print the contents of 'sample.txt' to the console
        console.log(data);
    })
    .catch(err => {
        console.error(err);
    });
// Asynchronously write the string 'Hello, World!' to the file 'output.txt' using promises
fs.writeFile('output.txt', 'Hello, World!')
    .then(() => {
        // Log a success message to the console if the file was written successfully
        console.log('File has been written successfully.');
    })
    .catch(err => {
        console.error(err);
    });
   