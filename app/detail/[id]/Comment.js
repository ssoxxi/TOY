'use client'

import { useEffect, useState } from "react"

export default function Comment(props){

    let [comment, setComment] = useState('')
    let [data, setData] = useState([])

    useEffect(()=>{
        // useEffect? 코드 보관함 -> 예: 타이머, ajax 등
        // 특징1. html로드/재렌더링 될 때마다 실행됨 -> 콜백함수 뒤에 ,[] 추가하면 해결
        // 특징2. html 보여준 후 늦게 실행 시작

        // 1. 컴포넌트 로드시 서버에서 댓글 가져옴
        // 2. 가져온 데이터는 stateㅔ 저장
        // 3. state를 html에 꽂아서 보여주기
        fetch('/api/comment/list?id=' + props._id).then(r=>r.json())
        .then((result)=>{
            console.log(result)
            setData(result)
            console.log(data)
        })
    }, [])

    return(
        <div>
            <hr></hr>
            <div> 댓글목록 </div>
            {
                data.length > 0 ?
                data.map((a, i)=>{
                    return(
                        <p key={i}>{a.content}</p>
                    )
                })
                : ' 댓글없음'
            }

            <input onChange={()=>{ setComment(e.target.value) }} placeholder="댓글을 입력하세요"/>
            <button onClick={()=>{

                console.log(comment)
                fetch('/api/comment/new', 
                    { method: 'POST', 
                        body: JSON.stringify({comment: comment, _id: props._id })
                    } 
                )
            }}>댓글전송</button>
        </div>
    )
}