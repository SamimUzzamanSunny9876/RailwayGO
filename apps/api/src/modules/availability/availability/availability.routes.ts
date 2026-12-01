import express, {  type Request, type Response } from 'express';

export const  availabiltiyRouter = express.Router({ caseSensitive: true, strict: true });

availabiltiyRouter.get('/', (req:Request, res:Response) => {
  res.send('Server is Available');
});

availabiltiyRouter.get('/events' , (req:Request, res:Response) =>{
   
    res.send({message: "Tom TOm"});
})



// mount the router on an app
