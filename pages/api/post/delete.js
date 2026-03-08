import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req, res){
    if(req.method == "DELETE"){

        let session = await getServerSession(req, res, authOptions)

        const client = await connectDB;
        const db = client.db("forum");

        console.log(req.body)

        let found = await db.collection("post").findOne(
            {_id: new ObjectId(req.body.id)}
        );

        if (found.author == session.user.email){
            let result = await db.collection("post").deleteOne(
                {_id: new ObjectId(req.body.id)}
            );

            return res.status(200).json("삭제 완료");
        }else {
            return 응답.status(500).json('현재유저와 작성자 불일치')
        }        
    }
}