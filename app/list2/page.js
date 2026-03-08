import { connectDB } from "@/util/database";
import Link from "next/link";
import ListItem from "./ListItem";

export const revalidate = 20 // 20sec 캐싱

export default async function List() {

  //db서버 연결
  const client = await connectDB;
  const db = client.db("forum")
  let result = await db.collection('post').find().toArray() // 특정 컬렉션의 모든 document를 array로 꺼내오기
  console.log(result)
    
    return (
    <div className="list-bg">
        <ListItem result ={result}/>
    </div>
  )
} 