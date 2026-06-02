import style from './Content.module.css'


function Content({ data,setData }){
    
    let remove = (id) => {
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`,{
            method : 'DELETE'
        })
        .then(res => res.json())
        .then(res => setData(data.filter(el => el.id !== id)))
    }

    return(
        <div className={style.content}>
            {data.map(el => (
                <div className={style.box} key={el.id}>
                    <input type="checkbox" />
                    <p>{el.title}</p>
                    <button onClick={() => remove(el.id)}>Remove</button>
                </div>
            ))}
        </div>
    )
}

export { Content }