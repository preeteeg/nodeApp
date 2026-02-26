//Create a minimal server that responds with JSON data.

const express = require("express");
const app = express();
app.use(express.json());  // to parse JSON bodies
app.get("/books", (req, res) => {
  const data = [{ title: "Learn Node", rating: 4 }];
  res.json(data);  // return JSON response
  console.log("Books endpoint was called");
  const bookTitle = req.query.title;  // get query parameter
  console.log(`Query parameter 'title': ${bookTitle}`);
  const bookData = JSON.parse (req.body);  // parse JSON body
 console.log(`Book data from request body: ${bookData.title}, ${bookData.rating}`);
});
app.listen(3000, () => console.log("Server running on port 3000"));