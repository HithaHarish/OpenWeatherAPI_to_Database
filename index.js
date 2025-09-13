const axios = require("axios"); // for API requests
const mysql = require("mysql2"); // for MySQL database

// Database connection configuration
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "yourpassword",
  database: "openweather_db"
});

//Establish the connection
db.connect((err) => {
  if (err) console.log("DB connection error:", err);
  else console.log("Database connected!");
});

// OR Use the following line if you want to connect immediately
// db.connect() ; 


// API request options
const options = {
  method: 'GET',
  url: 'https://api.openweathermap.org/data/2.5/weather',
  params: { q: 'London',
            appid: '2310f9c42bb1b51a2246288d2e1178b8', 
            units: 'metric' }
};

// 3️⃣ Make API request
axios.request(options)
  .then((response) => {
    const data = response.data;  // ✅ Data is available here

    console.log("Product data:", data);

    // Insert into database inside .then block
    const query = `INSERT INTO weather (asin, name, temperature) VALUES (?, ?, ?)`;
    const values = [
      'openweather-london',         // Dummy ASIN
      data.name,                    // City name, e.g., "London"
      data.main.temp                // Current temperature in Celsius
    ];

    db.query(query, values, (err, result) => {
      if (err) console.log("DB insert error:", err);
      else console.log("Data saved to database!");
      
      db.end(); // Close DB connection
    });

  })
  .catch((error) => {
    console.log("API request error:", error);
  });
