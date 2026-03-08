import { connectDB } from "@/util/database";

export default async function handler(req, res){

    //db서버 연결
    const client = await connectDB;
    const db = client.db("forum")
    let result = await db.collection('post').find().toArray() // 특정 컬렉션의 모든 document를 array로 꺼내오기

    if (req.method == "GET"){
        return (
            res.status(200).json(result)
        )
    }
    if (req.method == "POST"){
        return res.stastus(200).json("post")
    }
    
}