import { useState ,useEffect} from "react"
import axios from "axios"
import AddSection from "./AppResults"


function ToDoApp(){
    const [tasks ,setData] = useState([])
    const [loading , setLoading]  = useState(false)
    const [showAdd,setShowAdd] = useState(false)

async function fetchData() {
    setLoading(true)
    try {
        const response = await axios.get("https://one80daraga-training.onrender.com/tasks")
        setData(response.data)
        
    } catch (error) {
        console.log(error);
    }
    finally{
        setLoading(false)
    }
     
}
useEffect(()=> {  
fetchData()},[])
if(loading){
 return(
       <p className="flex font-bold justify-center items-center w-full h-[100vh] text-white text-[40px]"  style={{backgroundColor:"oklch(20.8% 0.042 265.755)"}}>Loading....</p>

 )
}

return(
    <>
    <div className="flex justify-center items-center w-full h-[100vh] bg-gray-100 ">
    <div className="flex-col justify-items-center w-[150vh] h-[90vh] rounded-2xl space-y-[15px]"  style={{backgroundColor:"oklch(20.8% 0.042 265.755)"}}>
            {showAdd ? (<AddSection closeForm={()=> setShowAdd(false)} refresh={fetchData} />) :
             (
                <div className="space-[15px] flex-col flex justify-center items-center p-[40px]">
                    <h1 className="text-white text-[50px] font-bold mb-[30px]" >To Do List</h1>
                <button 
                className="text-white text-[20px] bg-blue-500 p-[10px] rounded-xl w-[230px] h-[50px]" 
                onClick={()=>setShowAdd(true)}>Add New Task</button>
                </div>
                )}
                
        <div className="flex justify-between w-[140vh] shadow-xl rounded-2xl p-[10px]">
            <p className="text-gray-400 font-bold ">Filter by mounth</p>
            <select onChange={(e)=>setMonth(e.target.value)} 
                className="rounded-lg text-black font-bold bg-white w-[100px] p-[10px]">
                <option value="all">All</option>
                <option value="jan">Jan</option>
                <option value="feb">Feb</option>
                <option value="mar">Mar</option>
                <option value="apr">Apr</option>
                <option value="may">May</option>
                <option value="jun">Jun</option>
                <option value="jul">Jul</option>
                <option value="aug">Aug</option>
                <option value="sep">Sep</option>
                <option value="oct">Oct</option>
                <option value="nov">Nov</option>
                <option value="dec">Dec</option>
            </select>
        </div>
        <div className="space-y-3 pt-[0px]">
           {tasks.map((task)=>{
            const day = new Date(task.date).getDate()
            const month = new Date(task.date).toLocaleString("en-US",{month:"short"})

            return(
    
            <div key={task.id} className="flex justify-between items-center w-[140vh] shadow-xl rounded-2xl p-[10px] text-gray-200"style={{backgroundColor:"oklch(27.8% 0.033 256.848)"}}>
            
                <p className="bg-blue-500 w-[50px] h-[50px] rounded-xl font-bold flex-col content-center p-[11px] pt-[3px] text-[15px] ">{month} <br /> {day}</p>
                <p>{task.title}</p>
                <p className="bg-blue-500 w-[100px] h-[40px] text-center rounded-xl font-bold p-2">{task.duration}</p>

            </div>
           )})}

        </div>
    </div>
    </div>
    </>
)
}

export default ToDoApp