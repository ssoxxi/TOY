import { connectDB } from "@/util/database"

export default async function Home(){

  // MongoClient.connect()
  // 페이지 로드할 때마다 실행됨 → .connect는 자주 실행하면 큰일나므로 다른 곳에 뺴서 하기 → ../util/database.js
  const client = await connectDB;
  const db = client.db("forum")
  let result = await db.collection('post').find().toArray() // 특정 컬렉션의 모든 document를 array로 꺼내오기

  console.log(result)

  return(
    <div>안녕</div>
  )
}