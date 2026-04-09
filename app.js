//requiring modules
const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const mysql = require("mysql2");
require("dotenv").config();

//setting up the app
const app = express();
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// connecting to sql and creating a new database
var host = "localhost";
var user =  "root";
var password = "$Aumya13";
var database = "college_portal";
var sql;

var setup = mysql.createConnection({
  host: host,
  user: user,
  password: password
});

setup.connect(function () {
  setup.query("CREATE DATABASE IF NOT EXISTS " + database, function () {
    setup.end();

    sql = mysql.createConnection({
      host: host,
      user: user,
      password: password,
      database: database
    });

    sql.connect(function () {
      var table =
        "CREATE TABLE IF NOT EXISTS college_info (" +
        "id INT NOT NULL AUTO_INCREMENT PRIMARY KEY," +
        "title VARCHAR(200)," +
        "content TEXT," +
        "source VARCHAR(200)," +
        "date VARCHAR(50)," +
        "img VARCHAR(500)" +
        ")";

      sql.query(table, function () {
        sql.query("SELECT COUNT(*) AS total FROM college_info", function (err, result) {
          if (!err && result[0].total === 0) {
            var insert =
              "INSERT INTO college_info (title, content, source, date, img) VALUES ?";

            var values = [
              [
                "Admissions 2026",
                "Admissions are open for undergraduate and postgraduate courses. Students can apply online, submit documents, and complete verification with the college office.",
                "Admission Office",
                "April 8, 2026",
                "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80"
              ],
              [
                "Departments and Courses",
                "The college offers Computer Science, Commerce, Arts, Science, and Management courses with lab access, classroom learning, and experienced faculty support.",
                "Academic Section",
                "April 8, 2026",
                "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80"
              ],
              [
                "Scholarships and Student Support",
                "Students can apply for merit scholarships, financial support, hostel facilities, library access, sports activities, and placement training support.",
                "Student Welfare Cell",
                "April 8, 2026",
                "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80"
              ]
            ];

            sql.query(insert, [values]);
          }
        });
      });
    });
  });
});

//responsing with home.ejs file when / route is access
app.get("/", function (req, res) {
  res.render("home");
});

//send portal.ejs when someone gets /portal route
app.get("/portal", function (req, res) {
  sql.query("SELECT * FROM college_info", function (err, foundInfo) {
    !err && res.render("portal", { info: foundInfo });
  });
});

//parameters for fullpageview when clicked on a individual topic
app.get("/portal/:id", function (req, res) {
  sql.query("SELECT * FROM college_info WHERE id = ?", [req.params.id], function (err, result) {
    !err && res.render("fullpageview", { item: result[0] });
  });
});


app.get("/contact", function (req, res) {
  res.render("contact");
}); 


//setting a server, which is running the port 3000
const PORT = 8000;

app.listen(PORT, function () {
  console.log("Server started on port " + PORT);
});
