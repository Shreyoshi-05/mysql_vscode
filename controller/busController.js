import { db } from "../utils/db_connection.js";

export const addBus = (req,res) =>{
  const{busNumber,totalSeats,availableSeats} = req.body;
  const busQuery = `insert into bustTable(busNumber,totalSeats,availableSeats) values(?,?,?)`;

  if (!busNumber || !totalSeats || !availableSeats) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  db.execute(busQuery,[busNumber,totalSeats,availableSeats],(err)=>{
    if(err){
      res.status(500).send(err.message);
      return;
    }

    res.status(200).send("bus details added");
  })

};

export const getBus = (req,res) =>{
  const alldet = `select * from bustTable`;
  db.execute(alldet,(err,result)=>{
    if(err){
      res.status(500).send(err.message);
      return;
    }

    res.status(200).send(result);
  })
};