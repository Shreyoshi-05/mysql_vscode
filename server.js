import express from "express";
import mysql from "mysql2";

const app = express();

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "shreayoshi123",
  database: "testdb",
});
connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("connection had been created");

  const createQuery = `create table newstudent(
  id int auto_increment primary key,
  name varchar(50),
  email varchar(100)
  )`;

  connection.execute(createQuery, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }

    console.log("table created");
  });
});

app.get("/", (req, res) => {
  res.send("Hello world");
});

const port = 3000;
app.listen(port, () => {
  console.log("server is running on port ", port);
});
