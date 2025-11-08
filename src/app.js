const express = require('express');
const path = require('path');
const app = express();

// Middleware: body-parser to handle JSON requests
const bodyParser = require('body-parser');
app.use(bodyParser.json());

// Since index.html and the Node server are not on the same domain,
// we use express.static() to serve the HTML and avoid CORS issues
app.use(express.static(path.join(__dirname, '../public')));

// Load routes
const routes = require('./routes.js');
routes.init(app);

// Start the server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});