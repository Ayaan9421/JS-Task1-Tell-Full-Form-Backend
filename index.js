const express = require("express")
const cors = require("cors")
const mysql2 = require("mysql2")
require("dotenv").config(override = true)

const app = express();
app.use(cors())

const con = mysql2.createConnection({
	host: process.env.DB_HOST,
	user: process.env.DB_USER,
	password: process.env.DB_PASSWORD,
	database: process.env.DATABASE
});

const seedAcronym = [
	{ acronym: 'SSD', fullform: 'Solid State Drive' },
	{ acronym: 'GPU', fullform: 'Graphical Processing Unit' },
	{ acronym: 'CPU', fullform: 'Central Processing Unit' },
	{ acronym: 'RAM', fullform: 'Random Access Memory' },
	{ acronym: 'HTTP', fullform: 'HyperText Transfer Protocol' },
	{ acronym: 'HTTPS', fullform: 'HyperText Transfer Protocol Secure' },
	{ acronym: 'URL', fullform: 'Uniform Resource Locator' },
	{ acronym: 'IP', fullform: 'Internet Protocol' },
	{ acronym: 'API', fullform: 'Application Programming Interface' },
	{ acronym: 'JSON', fullform: 'JavaScript Object Notation' },
	{ acronym: 'HTML', fullform: 'HyperText Markup Language' },
	{ acronym: 'CSS', fullform: 'Cascading Style Sheets' },
	{ acronym: 'DNS', fullform: 'Domain Name System' },
	{ acronym: 'SQL', fullform: 'Structured Query Language' },
	{ acronym: 'IDE', fullform: 'Integrated Development Environment' },
	{ acronym: 'UI', fullform: 'User Interface' },
	{ acronym: 'UX', fullform: 'User Experience' },
	{ acronym: 'AI', fullform: 'Artificial Intelligence' },
	{ acronym: 'ML', fullform: 'Machine Learning' },
	{ acronym: 'IOT', fullform: 'Internet of Things' }
];


app.get("/seed-acronym", (req, res) => {
	const values = seedAcronym.map(q => [q.acronym, q.fullform]);
	const sql = "INSERT INTO acronym (acronym, fullform) VALUES ?";

	con.query(sql, [values], (err, result) => {
		if (err) {
			console.error("Error inserting acronym:", err);
			return res.status(500).send("Seeding failed.");
		}
		res.send(`Seeded ${result.affectedRows} Acronym successfully.`);
	});
});

app.get("/random-acronym", (req, res) => {
	let sql = "select * from acronym order by RAND() limit 1";
	con.query(sql, (error, response) => {
		if (error) res.status(500).send(err);
		else res.status(200).send(response[0]);
	});
});

app.listen(8000, () => {
	console.log("Server Running at Port 8000");
});