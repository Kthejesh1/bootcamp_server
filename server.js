const express = require('express');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({path: './config/config.env'});

const app = express();

// Accessing env vars
const PORT = process.env.PORT;

app.listen(PORT, ()=> console.log('Server running on port ', PORT));