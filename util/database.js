import { MongoClient } from 'mongodb'

const url = 'mongodb+srv://admin:admin@ssoxxi.vhfpqnm.mongodb.net/?appName=ssoxxi'
let connectDB //변수생성

if (process.env.NODE_ENV === 'development') { // 개발단계에서 생성한 글로벌 변수
  if (!global._mongo) {
    global._mongo = new MongoClient(url).connect()
  }
  connectDB = global._mongo
} else {
  connectDB = new MongoClient(url).connect()
}
export { connectDB }