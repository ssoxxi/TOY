import { connectDB } from "@/util/database"
import { ObjectId } from "mongodb"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]"

export default async function handler(req, res) {
   let session = await getServerSession(req, res, authOptions)
  if (session){
    if (req.method == 'POST'){
      console.log(req.body)

      req.body = JSON.parse(req.body)
      let target = {
        content : req.body.comment,
        parent : new ObjectId(req.body._id),
        author : session.user.email
      }
      
      const db = (await connectDB).db('forum');
      let result = await db.collection('comment').insertOne(target);
      res.status(200).json('저장완료')
    }
  }
} 