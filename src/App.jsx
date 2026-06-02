import { AddPhost } from './commponent/AddPhost/AddPhost.jsx'
import { LayOut } from './commponent/LayOut/LayOut.jsx'
import { Route,Routes } from 'react-router-dom'
import { useState,useEffect } from 'react'
import style from './App.module.css'


function App(){

    let [ defulte,setDefulte ] = useState([])
    let [ data,setData ] = useState([])
    let [ nextPage,setNextPage ] = useState([])

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
        .then(response => response.json())
        .then(json => setData(json))
    },[])

    
    return(
        <div className={style.screen}>
            <div className={style.block}>
                <Routes>
                    <Route path='/' element={<LayOut data={data} setData={setData}/>}>
                        <Route index element={<AddPhost data={data} setData={setData}/>}/>
                    </Route>
                </Routes>
            </div>    
        </div>
    )
}

export { App }
