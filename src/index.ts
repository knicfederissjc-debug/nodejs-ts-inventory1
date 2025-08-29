console.log(2+3)
import express, { Request, Response } from "express"; 

 
require("dotenv").config(); 
const cors = require("cors"); 
const app = express(); 
 
app.use(cors()); 
 
const PORT = process.env.PORT || 8000; 
 
app.use(express.json()); 
 
app.listen(PORT, () => {
  
  console.log(`Server is running on http://localhost:${PORT}`); 
});

//create API
//GET, POST, PUT, DELETE
//http:localhost:8000/customers
// register routes BEFORE starting the server

app.get("/customers", async (req: Request, res: Response) => {
  console.log("GET /customers called"); // ← ADD THIS
  const customers = [
    { 
      name: "John Doe", 
      email: "john.doe@example.com", 
      phone: "+1234567890" },
    {
      name: "Muke John",
      email: "john.muke@example.com",
      phone: "+0987654321",
    },
  ];

  return res.status(200).json(customers);
});
