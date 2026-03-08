import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";

export default async function handler(req, res) {
    if(req.method == "POST"){
        const client = await connectDB;
        const db = client.db("forum");

        console.log(req.body)

        let updated = {
            title : req.body.title,
            content : req.body.content
        }
        let result = await db.collection("post").updateOne(
            {_id: new ObjectId(req.body._id)},
            {$set: updated}
        );

        res.status(200).redirect('/list')

    }
}