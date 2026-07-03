import mysql from "mysql2";
import { bookingTable } from "../tables/bookingTable.js";
import { paymentTable } from "../tables/paymentsTable.js";
import { userTable } from "../tables/userTables.js";
import { busTable } from "../tables/busTable.js";


const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "shreayoshi123",
  database: "busdb",
});


 connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }

  // console.log("connection had been created");

  // const createQuery = `create table newstudent(
  // id int auto_increment primary key,
  // name varchar(50),
  // email varchar(100)
  // )`;

  connection.execute(bookingTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }

    // console.log("book bus table created");
  });

  connection.execute(busTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }

    // console.log("book bus table created");
  });

  connection.execute(paymentTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }

    // console.log("book bus table created");
  });

  connection.execute(userTable, (err) => {
    if (err) {
      console.log(err);
      connection.end();
      return;
    }

    // console.log("book bus table created");
  });

});

export const db = connection;