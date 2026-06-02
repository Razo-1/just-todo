import { useState } from "react"
import style from './AddPhost.module.css'

function AddPhost({ data,setData }){

    let [text,setText] = useState('')

    let addElement = (e) => {
        setText(e.target.value)
    }

    let newElement = () => {
        if(text.trim()){
            let info = {
                "userId":1,
                "id": Date.now(),
                "title": text,
                "completed": false
            }
            setData([info,...data])
            setText('')
        }
    }
    return(
        <div className={style.control}>
            <input type="text" value={text} onChange={(e) => addElement(e)}/>
            <button onClick={newElement}>Add</button>
        </div>
    )
}

export { AddPhost }