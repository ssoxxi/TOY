import { connectDB } from "@/util/database.js";
import { ObjectId } from "mongodb";

export default async function Edit({ params }){

    const client = await connectDB;
    const db = client.db("forum");

    const { id } = await params;

    let result = await db.collection("post").findOne({
        _id: new ObjectId(id),
    });

    
    

    console.log(result)

    return(
        <div className="p-20">
            <h4>글 수정</h4>
            <form action="/api/post/edit" method="POST">
                <input name="title" defaultValue={result?.title}/>
                <input name="content" defaultValue={result?.content}/>
                <input style={{display: 'none'}} name="_id" defaultValue={result?._id.toString()}/>
                <button type="submit">저장</button>
            </form>
        </div>
    )
}