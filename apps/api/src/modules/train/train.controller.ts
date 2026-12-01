import type { Request, Response } from "express";


const getAllTrains =  async (req:Request, res: Response) =>{
    res.send({message: [11,12,13]})
}

export default {
    getAllTrains
}