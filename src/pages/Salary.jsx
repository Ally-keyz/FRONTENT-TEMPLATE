import { GoalIcon, Plus, PlusIcon, X, XIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom';

function Salary() {
  const tableHeaders = ["EmployeeNumber" ,"FirstName" ,"LastName" ,"Position" , "Gender" , "Hired Date" , "Department"  ]
  const [employeeData , setEmployeeData] = useState([]);
  const [singleData , setSingleData] = useState([]);
  const [departments , setDepartments] = useState([]);
  const [createModal , setCreateModal] = useState(false);
  const [showDelete , setShowDelete] = useState(false);
  const [editShown , setEditShown] = useState(false);
  const handleEditShow = (employeeData)=>{
      setSingleData(employeeData);
      setEditShown(true);
  }
  const formatDate = (date)=>{
    const now = new Date();
    const formated = now.toISOString(date).split('T')[0];
    return formated
  }
  const handleFind = async()=>{
    try {
      const res = await fetch("http://localhost:3000/employees/employees");
      if(!res.ok || res.length === 0){
        console.error(`No data found ${res.status}`)
      }
      const data = await res.json();
      setEmployeeData(data.employees);
    } catch (error) {
      
    }
  }


const handleDepartments = async()=>{
    try {
      const res = await fetch("http://localhost:3000/department");
      if(!res.ok){
        console.error(`Error fetchin departments ${res.status} and ${res.statusText}`);
      }
      const data = await res.json();
      setDepartments(data?.departments);
    } catch (error) {
      console.error(error.message);
    }
  }
  const closeModal = ()=>{
    setCreateModal(false)
  }

  useEffect(()=>{
    handleDepartments();
    handleFind();
  } ,[]);


  return (
    <div className='w-full'>
              <div className="flex p-5 justify-between  bg-orange-50 rounded-lg">
                  <div className="">
                  <h1 className='text-[17px] font-medium text-[#008A75] '>Salary <span className='text-black'> Managment</span> </h1>
                  <p className='text-[14px] font-medium text-gray-500 mt-1 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus repellat eum <br /> officiis itaque ea ex saepe harum iusto perferendis! Nulla inventore .</p>
                  </div>
                  <div className="">
          <button onClick={()=> setCreateModal(true)} className='bg-orange-500 px-4 py-2 rounded-lg text-white text-[13px] cursor-pointer hover:px-6 transition-all flex duration-500 font-medium'>
          <Plus className='w-5 h-5 mr-1'/>
          Record</button>
                  </div>
              </div>
      <div className="pt-5">
        <div className="flex justify-center p-3">
        <h1 className='text-gray-700 uppercase font-medium text-[18px]'>Current Employee <span className='text-[#008A75]'>Records</span></h1>
       </div>
      <div className="w-full bg-orange-100 p-8 rounded-lg h-[300px] overflow-auto">
        <table className='bg-orange-50 w-full rounded-lg  '>
          <thead className='bg-orange-100 rounded-lg border-b border-gray-300'>
            <tr>
              {tableHeaders.map((header)=>(
              <th className='text-left text-gray-600 text-[13px] font-medium px-4 py-3'>
               {header}
              </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {employeeData.length === 0 ?
            (<tr>
              <td className='text-center font-medium text-red-500 text-[16px]'>
                 No employee data found !
              </td>
            </tr>):
            employeeData.map((employee)=>(
              <tr key={employee._id}>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{employee._id}</td>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{employee.firstName}</td>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{employee.lastName}</td>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{employee.position}</td>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{employee.gender}</td>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{formatDate(employee.hiredDate)}</td>
                <td className='text-left text-gray-500 text-[12px] font-medium px-4 py-3'>{employee.departmentId?.departmentName}</td>
              </tr>
            ))
}
          </tbody>
        </table>
      </div>
      </div>
       {
        editShown &&
        (
          <EditModal departments = {departments} onClose={()=> setEditShown(false)} employee={singleData}  />
        )
      }
      {createModal &&
      (
        <Modal departments = {departments} onClose={()=> setCreateModal(false)}/>
      )
      }
      {
        showDelete && (
          <DeleteModal employee={singleData} onClose={()=> setShowDelete(false)} />
        )
      }

    </div>
  )
}

const Modal = ({departments, onClose})=>{
  const [firstName , setFirstName] = useState("");
  const [lastName , setLastName] = useState("");
  const [position , setPosition] = useState("");
  const [gender , setGender] = useState("");
  const [telephone , setTelephone] = useState("");
  const [department , setDepartment] = useState("");
  const [error , setError] = useState("");
  const [success , setSuccess] = useState("");
  const [loading ,setLoading] = useState(false);
    const handleCreate = async(e)=>{
      e.preventDefault();
    try {
      setLoading(true)
      if(!firstName ||!lastName ||!position ||! gender ||! telephone ||! department){
        console.log(firstName ,lastName ,position ,gender ,telephone , department)
        setError("Please provide All fields");
        setLoading(false)
        return;
      }
      const res = await fetch("http://localhost:3000/employees/employees",{
        headers:{
          "Content-Type":"Application/json"
        },
        method:"POST",
        body : JSON.stringify(
          {firstName :firstName, lastName : lastName , position :position,  gender:gender , telephone:`${telephone}` , departmentId:department}
        )
      })
      if(!res.status == 201){
        setError(`Failed to create employee ${res.status}`)
      }
      if(res.status == 201){
        setSuccess("Employee registered successfully");
        onClose();
      }
      console.log(res);
    } catch (error) {
      console.error(error.message);
    }finally{
      setLoading(false)
    }
  }

  return(
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/60 backdrop-blur-sm">
        <div className="flex justify-end absolute top-5 right-5 px-5">
            {error && (
                <div className="bg-red-500 flex text-white text-[16px] px-4 py-3 rounded-md relative" role="alert">
                    <p className="font-medium text-[14px]">Error!</p>
                    <span className="block sm:inline text-[12px] font-medium mt-[2px] mr-2 ml-2"> {error}</span>
                    <X onClick={()=>setError("")} className='w-5 h-5 mt-[1px] cursor-pointer text-white'/>
                </div>
            )}
            {success && (
                <div className="bg-[#008A75] flex  text-white transition-all durtion-600 px-4 py-3 rounded-md relative" role="alert">
                    <p className="font-medium text-[14px]">Success!</p>
                    <span className="block sm:inline text-[12px] font-medium mt-[2px] mr-2 ml-2">Employee created</span>
                    <X onClick={()=>setError("")} className='w-5 h-5 mt-[1px] cursor-pointer text-white'/>
                </div>
            )}
        </div>
       <div className="bg-white p-5 w-[500px] h-[400px] rounded-lg">
        <div className="flex justify-between p-2">
          <h1 className='text-[16px] font-medium text-gray-700'>CREATE <span className='text-[#008A75]'>EMPLOYEE</span></h1>
          <XIcon onClick={onClose} className='text-red-500 cursor-pointer hover:scale-120 transition-all duration:500 w-5 h-5' />
        </div>
        <div className="p-4 mt-5 ">
          <div className="grid grid-cols-2 gap-4">
           <div className="">
            <span className='text-[13px] font-medium text-gray-500'>First Name <span className='text-red-500'>*</span></span>
            <input onChange={(e)=> setFirstName(e.target.value)} type="text" value={firstName} className='px-4 py-1.5 w-full text-[12px] border font-medium border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]' placeholder='your first name' />
           </div>
            <div className="">
            <span className='text-[13px] font-medium text-gray-500'>Last Name <span className='text-red-500'>*</span></span>
            <input type="text" onChange={(e)=> setLastName(e.target.value)} value={lastName} className='px-4 py-1.5 w-full text-[12px] border font-medium border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]' placeholder='your last name' />
           </div>
            <div className="">
            <span className='text-[13px] font-medium text-gray-500'>Position <span className='text-red-500'>*</span></span>
            <select name="Position" onChange={(e)=> setPosition(e.target.value)} value={position} className='px-4 py-1.5 w-full text-[12px] font-medium border border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]' id="">
                              <option value="" disabled>
    Select Position
  </option>
              <option value="admin" >Admin</option>
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
           </div>
            <div className="">
            <span className='text-[13px] font-medium text-gray-500'>Department <span className='text-red-500'>*</span></span>
<select
  onChange={(e) => setDepartment(e.target.value)}
  value={department}
  className='px-4 py-1.5 w-full text-[12px] font-medium border border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]'
>
  {/* 1. Add a default placeholder option */}
  <option value="" disabled>
    Select Department
  </option>

  {/* 2. Map the departments */}
  {departments &&
    departments.map((depart) => (
      <option key={depart._id} value={depart._id}>
        {depart.departmentName}
      </option>
    ))}
</select>
           </div>
            <div className="">
            <span className='text-[13px] font-medium text-gray-500'>Gender <span className='text-red-500'>*</span></span>
            <select name="Gender" onChange={(e)=> setGender(e.target.value)} value={gender} className='px-4 py-1.5 w-full text-[12px] font-medium border border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]' id="">
                <option value="" disabled>
    Select Gender
  </option>
              <option value="male" >Male</option>
              <option value="female">Female</option>
            </select>
           </div>
            <div className="">
            <span className='text-[13px] font-medium text-gray-500'>Phone Number <span className='text-red-500'>*</span></span>
            <input type="number"  onChange={(e)=> setTelephone(e.target.value)} value={telephone} className='px-4 py-1.5 w-full text-[12px] border font-medium border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]' placeholder='07********' />
           </div>
          </div>
          <div className="w-full py-10">
            <button onClick={handleCreate} className='w-full px-4 py-2 rounded-lg bg-[#008A75] cursor-pointer  flex  justify-center hover:justify-start hover:scale-105 transition-all duration-500 text-[13px] font-medium text-white'>
              <PlusIcon  className='w-5 h-5 mr-1'/>
              {loading ? "Creating..." :"Create"}</button>
          </div>
        </div>

       </div>
    </div>
  )
}

function EditModal ({departments , onClose  , employee}){
  const [Department , setDepartment] = useState("");
  const [loading , setLoading] = useState(false);

  const changeDepartment = async(e)=>{
    e.preventDefault();
    try {
      setLoading(true)
      console.log(Department);
      const res = await fetch(`http://localhost:3000/employees/employees/${employee._id}/department`,
        {
          method:"PUT",
          headers:{
            "Content-Type":"Application/json"
          },
          body:JSON.stringify({
           departmentId:Department
          })
        }
      )
      if(!res.ok){
        console.error(`Failed to change department ${res.status}`);
        return;
      }
      onClose();
    } catch (error) {
      console.error(error.message);
    }finally{
      setLoading(false);
    }
  }
   return(
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/60 backdrop-blur-sm">
       <div className="bg-white p-5 w-[500px] h-[300px] rounded-lg">
        <div className="flex justify-between p-2">
          <h1 className='text-[16px] font-medium text-gray-700'>EDIT <span className='text-[#008A75]'>EMPLOYEE</span></h1>
          <XIcon onClick={onClose} className='text-red-500 cursor-pointer hover:scale-120 transition-all duration:500 w-5 h-5' />
        </div>
        <div className="p-4 mt-5 ">
          <div className="grid grid-cols-1 gap-4">
            <div className="">
            <span className='text-[13px] font-medium text-gray-500'>Department <span className='text-red-500'>*</span></span>
            <select  onChange={(e)=> setDepartment(e.target.value)} value={Department} name="Position" className='px-4 py-2 mt-1 w-full text-[12px] font-medium border border-gray-400 rounded-lg focus:outline-none focus:border-[#008A75]' id="">
              <option value="" disabled>Select Department</option>
             {
              departments.length !==0 &&
              departments?.map((depart)=>
                           (
              <option key={depart._id} value={depart._id}>{depart.departmentName}</option>
              )
            )
             }
            </select>
           </div>
          </div>
          <div className="w-full py-5">
            <button onClick={changeDepartment} className='w-full px-4 py-2 rounded-lg bg-[#008A75] cursor-pointer  flex  justify-center hover:justify-start hover:scale-105 transition-all duration-500 text-[13px] font-medium text-white'>
              <PlusIcon  className='w-5 h-5 mr-1'/>
              {loading ? "Saving..." : "Save"}</button>
          </div>
        </div>

       </div>
    </div>
  )
}

function DeleteModal ({ onClose  , employee}){
  const [loading , setLoading] = useState(false)
  const handleDelete = async()=>{
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:3000/employees/employees/${employee._id}` ,{
        method:"DELETE",
        headers:{
          "Content-Type":"Application/json"
        }
      })
      if(!res.ok){
        console.log(`Failed to delete employee ${res.status}`);
        return;
      }
       onClose();
    } catch (error) {
      console.error(error.message);
    }finally{
      setLoading(false)
    }
  }  

   return(
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/60 backdrop-blur-sm">
       <div className="bg-white p-5 w-[430px] h-[250px] rounded-lg">
        <div className="flex justify-between p-2">
          <h1 className='text-[16px] font-medium text-gray-700'>DELETE <span className='text-[#008A75] uppercase font-bold'>{employee.firstName + " " + employee.lastName}</span></h1>
          <XIcon onClick={onClose} className='text-red-500 cursor-pointer hover:scale-120 transition-all duration:500 w-5 h-5' />
        </div>
        <div className="flex flex-col p-5">
          <h1 className='text-red-600 font-medium text-[14px] '>Are you sure you want to delete this employee ?</h1>
          <p className='text-[12px] mt-1 font-medium text-gray-500'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae deserunt, saepe id eaque assumenda, et libero! Harum, ex.</p>
        </div>
         <div className="flex justify-between w-full p-5">
          <button onClick={onClose} className='border border-gray-400 cursor-pointer px-6 p-2 rounded-lg text-gray-500 font-medium hover:px-10 hover:bg-gray-400 hover:text-white tansition-all duration-500 text-[12px]'>Cancel</button>
          <button onClick={handleDelete} className=' cursor-pointer px-6 p-2 rounded-lg text-white font-medium hover:px-10 hover:text-white bg-red-600 tansition-all duration-500 text-[12px]'>{loading ? "Deleting..." :"Delete"}</button>
         </div>
       </div>
    </div>
  )
}



export default Salary

