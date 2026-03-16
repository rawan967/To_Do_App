import axios from "axios"
import {  useState } from "react"





function AddSection({closeForm , refresh}){    
    const [title ,setTitle] = useState("")
    const [duration ,setDuration] = useState("")
    const [date,setDate] = useState("")

async function addTask(params) {
    await axios.post(
        "https://one80daraga-training.onrender.com/tasks" ,
        {
            title
            ,duration
            ,date
        }
    ) 
    refresh()
    closeForm ()
    
}
    return(
        <div className="space-y-[50px] flex-col justify-items-center p-[10px] pt-[60px]">
            <div className="flex justify-center space-x-[100px] text-[20px] font-bold">
                <div className="flex-col space-y-2">
                    <p className=" text-gray-200">Title</p>
                    <input 
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                    type="text" className="w-[200px] bg-gray-500 rounded"/>
                </div>
        
                <div className="flex-col space-y-2">
                    <p className="text-gray-200">Duration(Day)</p>
                    <input
                    value={duration}
                    onChange={(e)=> setDuration(e.target.value)}
                     type="text" className="w-[200px] bg-gray-500 rounded "/>
                </div>  
                <div className="flex-col space-y-2">
                    <p className="text-gray-200 ">Date</p>
                    <input
                        value={date}
                        onChange={(e)=>setDate(e.target.value)}
                        type="date"
                        className="w-[200px] bg-gray-500 rounded"
                    />
                </div>
            </div>
        <div className="flex space-x-5 shadow-xl rounded-2xl p-[10px]">
                <button onClick={addTask } className="w-[100px] text-white text-[20px] bg-blue-500 p-[10px] rounded-xl">Add</button>
                <button onClick={closeForm}  className="w-[100px] text-white text-[20px] bg-blue-500 p-[10px] rounded-xl">Cancel</button>
        </div>

        </div>
    )
}

export default AddSection