import { Router, type Request, type Response } from "express";


export const trainRouter = Router();

trainRouter.get('/', (req:Request, res:Response ) =>{
   
    res.send({message: "this is train routes"})
})