//The http module provides methods to transfer data over HTTP. To include the http module in your application, you should require it.

let http = require('http');
http.createServer(function (req, res) {
    res.write('hello from server');//write a response to the client
    res.end();//end of response from server
}).listen(6000);//the server instance listens for http requests on port 6000



//The fs module is used to interact with a file system. It does not need to be installed because it is part of the Node.js core and can simply be required. The following code sample reads a local file asynchronously using the fs module and prints the file contents to the console

const fs = require('fs');
// Asynchronously read the file 'sample.txt'
fs.readFile('sample.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    // Print the contents of 'sample.txt' to the console
    console.log(data);
});


//The fs module can also be used for input and output, known as I/O. The fs module methods can be used to retrieve information from or write data to an external file.
// The following code sample writes a string to a file named 'output.txt' using the fs module.

const fs = require('fs');
// Asynchronously write the string 'Hello, World!' to the file 'output.txt'
fs.writeFile('output.txt', 'Hello, World!', (err) => {
    if (err) {
        console.error(err);
        return;
    }
    // Log a success message to the console if the file was written successfully
    console.log('File has been written successfully.');
}); 


//The OS module provides methods to retrieve information from the operating system that the application is running on and interact with it. 
// This is sample code from the OS module that gets the computer's platform and architecture.
let os = require('os');
console.log("Computer OS Platform Info : " + os.platform());
console.log("Computer OS Architecture Info: " + os.arch());

//The path module allows you to retrieve and manipulate directory and file paths.
//The following code retrieves the last portion of a given file path and prints that value to the console:
const path = require('path');
let result = path.basename('/content/index/home.html');
console.log(result); //outputs home.html to the console



//The Node.js util module is intended for internal use for accomplishing such tasks as debugging and deprecating functions. Say you want to debug a program to count the number of iterations in a loop. You could use util.format() method as follows:
const util = require('util');
let count = 0;
for (let i = 0; i < 5; i++) {
    count++;
    console.log(util.format('The count is: %d', count));
}


//The URL module is used to divide up a web address into readable parts. Here is a sample code that returns the value of the "firstName" query object from the given URL.
const url = require('url');
let webAddress = 'http://localhost:2000/index.html?lastName=Kent&firstName=Clark';
let qry = url.parse(webAddress, true);
let qrydata = qry.query; //returns an object: {lastName: 'Kent', firstName: 'Clark'}
console.log(qrydata.firstName); //outputs Clark


//The querystring module provides methods to parse through the query string of a URL.
//For example, the following code retrieves the value of the "firstName" query object from the given URL using the querystring module:
let qry = require('querystring');
let qryParams = qry.parse('lastName=Kent&firstName=Clark');
console.log(qryParams.firstName); //returns Clark