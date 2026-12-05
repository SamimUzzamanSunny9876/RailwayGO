import { paymentCollection, type IPaymentTransaction } from "./payment.model.ts";


const loadAllPayments =async ():Promise<IPaymentTransaction[]>=> {
  
    const cursor =  paymentCollection.find();
    const result = await cursor.toArray();
    return result
}

export default {
    loadAllPayments
}