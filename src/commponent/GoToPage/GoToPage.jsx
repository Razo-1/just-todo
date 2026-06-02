import { useState,useEffect } from "react"
import style from './GoToPage.module.css'


function GoToPage({ data,setData }){

    let [page,setPage] = useState([])

    useEffect(()=>{
            fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => response.json())
            .then(json => setPage(json))
        },[])

    let count = page.length / 10
    let total = Array.from({length : count - 1},(_,ind) => ind + 1 )


    let MapsTo = (list) =>{
        fetch(`https://jsonplaceholder.typicode.com/todos?_start=${list}&_limit=10`)
        .then(res => res.json())
        .then(res => setData(res))
    }
    return(
        <div className={style.controlCommponent}>
            {total.map(el => <button key={el} onClick={() => MapsTo(el * 10)}>{el}</button>)}
        </div>
    )

}

export { GoToPage }