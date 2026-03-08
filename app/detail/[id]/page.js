import { connectDB } from "@/util/database.js";
import { ObjectId } from "mongodb";
import { notFound } from "next/navigation";
import Comment from "./Comment";

export default async function Detail({ params }) {
  const { id } = await params; // ✅ Promise unwrap

  if (!ObjectId.isValid(id)) return notFound();

  const client = await connectDB;
  const db = client.db("forum");

  const result = await db.collection("post").findOne({
    _id: new ObjectId(id),
  });

  if (!result) return notFound();

  return (
    <div>
      <h4>상세페이지</h4>
      <h4>{result._id.toString()}</h4>
      <p>{result.contents}</p>
      <Comment _id = {result._id.toString()}/>
    </div>
  );
}