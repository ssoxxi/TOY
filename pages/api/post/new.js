import { connectDB } from "@/util/database";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req, res){
    // 유저가 보낸 글을 db에 저장하기

    if (req.method == 'POST'){
        // console.log(req.body) // 유저 글
        let session = await getServerSession(req, res, authOptions)
        
        if (session){
            console.log(session.user.email)
            req.body.author = session.user.email
        }
        
        if (req.body.title == ''){
            return res.status(500).json('제목 안썼음')
        } 
        if (req.body.content == ''){
            return res.status(500).json('내용 안썼음')
        } 

        try{
            //db서버 연결
            const client = await connectDB;
            const db = client.db("forum")
            let result = await db.collection('post').insertOne(req.body)

            return res.redirect(302, '/list')
        }catch(error){
            return res.json('오류발생')
        }
        
    }

}