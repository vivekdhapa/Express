import 'dotenv/config'  
import express from 'express'

import logger from "./logger.js";
import morgan from "morgan";
const app=express()
 
const port =process.env.PORT ||3000

app.use(express.json())//accept the data which comes in json format

const morganFormat = ":method :url :status :response-time ms";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

let iceCreamData=[]
let nextId=1

//add a new icecream
app.post('/ice-cream',(req,res)=>{//to save the data in db post is better
    logger.info("a post request is made")
   const {name,price}= req.body 
//    console.log(req.body);   >>> jo input hai vhi mil rha hai output me
//    res.json(req.body)
    
   const newIceCream={id:nextId++, name , price}
   iceCreamData.push(newIceCream)
   res.status(201).send(newIceCream)
})
//get all icecream
app.get('/listIceCreams',(req,res)=>{
    res.status(200).send(iceCreamData)// console.log(iceCreamData)
})

//get a icecream with id
app.get('/listIceCreams/:id',(req,res)=>{
    const container=iceCreamData.find(i=> i.id===parseInt(req.params.id))// lists the icecream with specific id
    if(!container){
        return res.status(404).send('ice-cream not found')
    } res.status(200).send(container)
})

//update icecream-----put

app.put('/listIceCreams/:id',(req,res)=>{
    const container=iceCreamData.find(i=> i.id===parseInt(req.params.id))
    if(!container){
        return res.status(404).send('ice-cream not found')
    } 
    const {name,price}=req.body
    container.name=name
    container.price=price
    res.send(200).send(container)
})

//delete icecream
app.delete('/listIceCreams/:id',(req,res)=>{
    console.log("delete")
    console.log(req.params.id)
    const index=iceCreamData.findIndex(i=> i.id ===parseInt(req.params.id))
    if(index=== -1){
        return res.status(404).send('icecream not found')
    }
    iceCreamData.splice(index,1)
    res.status(202).send('deleted')

})

app.listen(port,()=>{
    console.log(`server is running at port: ${port}...`);
    
})   