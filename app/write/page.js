export default function Write(){

    if(session){
        return(
            <div className="p-20">
                <h4>글 작성</h4>
                <form action="/api/post/new" method="POST">
                    <input name="title" placeholder="제목을 입력하세요."/>
                    <input name="content" placeholder="내용을 입력하세요."/>
                    <button type="submit">저장</button>
                </form>
            </div>
        )
    }
}