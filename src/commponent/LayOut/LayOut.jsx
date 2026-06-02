import { GoToPage } from '../GoToPage/GoToPage.jsx'
import { Content } from '../Content/Content.jsx'
import { Outlet } from 'react-router-dom'


function LayOut({ data,setData }){
    
    return(
        <>  
            <Outlet/>
            <Content data={data} setData={setData}/>
            <GoToPage data={data} setData={setData}/>
        </>
    )
}

export { LayOut }