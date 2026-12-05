import { trainCollection, type ITrain } from "./train.model.ts";



const loadAllTrains = async() :Promise<ITrain[]> =>{
     
    const cursor =  trainCollection.find()
    return  await cursor.toArray()

}

export default {
    loadAllTrains
}

