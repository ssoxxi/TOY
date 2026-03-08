'use client'

import Link from "next/link"
import { useRouter } from "next/navigation"

export default function ListItem({result}){
    const router = useRouter()

    return(
        <div className="list-bg">
            { result.map((a, i)=>
                <div className="list-item" key={i}>
                    <Link href={'/detail/' +  result[i]._id}><h4>{ result[i].title}</h4></Link>
                    <Link href={'/edit/' + result[i]._id} className="list-btn">✏️</Link>
                    
                    <span onClick={(e)=>{
                        // GET::form  요청시 항상 새로고침 | ajax 요청시 새로고침 x
                        // fetch('/api/test').then(()=>{
                        //     console.log("get 완료")
                        // })

                        //POST::get방식에 method:"POST"
                        // 데이터 전달하려면? body: 'data'
                        // 서버로 array, object전달? JSON.stringfy({key: 'value'}) -> 따옴표 제거? JSON.parse('{"key":"value"}')
                        fetch('/api/post/delete', {method:'DELETE', body: result[i]._id})
                        .then((r)=>{
                            if(r.status == 200){
                                e.target.parentElement.style.opacity = 0;
                                setTimeout(()=>{
                                e.target.parentElement.style.display = 'none';
                                }, 1000)

                                router.push('/list')
                                router.refresh()
                            }
                        })
                    }}>🗑️</span>
                    <p>1월 1일</p>
                </div>
            ) }
        </div>
    )
}