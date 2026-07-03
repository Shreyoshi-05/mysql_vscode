import path from "path";
import{ db } from "../utils/db_connection.js";
import { Connection } from "mysql2";

export const showHomePage = (req, res) => {
  res.sendFile(path.resolve("html/home.html"));
};

export const userController = (req, res) => {
  const { name, email } = req.body;
  // console.log(name,email);

  const insertUser = `insert into userTable(name,email) values(?,?)`;

  db.execute(insertUser, [name, email], (err) => {
    if (err) {
      console.log(err.message);
      res.status(500).send(err.message);
    }

    console.log("name email has been inserted");
    res.status(200).send(`user with name ${name} had been added`);
  });
};

export const updateUser = (req,res) =>{
  const {id} = req.params;
  const {name} = req.body;

  const updateQuery  = `update userTable set name = ? where id = ?`;

  db.execute(updateQuery,[name,id],(err,result)=>{
    if(err){
      console.log(err.message);
      res.status(500).send(err.message);
      return;
    }

    res.status(200).send("user had been updated");
  })
};

export const deleteUser = (req,res) => {
  const{id} = req.params;
  const userId = `delete from userTable where id = ?`;

  db.execute(userId,[id],(err)=>{
    if(err){
      res.status(500).send(err.message);
      return;
    }

    res.status(200).send(`user with id ${id} is deleted`);
  })
}

export const getAllUsers = (req,res) =>{ 
  const query = `select * from userTable`;

  db.execute(query,(err,result)=>{
    if(err){
      res.status(500).send(err.message);
      return;
    }

    res.status(200).send(result);
  })
}