import React from 'react'

import{useForm} from 'react-hook-form'
const Adduserform = ({setUser, setToggle}) => {
let {register,
  handleSubmit,
   reset,
   formState:{errors}}=useForm();
 
  let handleFormSubmit=(data)=>{
    setUser((prev)=>[...prev,data])
     setToggle(false)
    reset()
  }

  console.log("errors->",errors)
  return (
    <div className='h-[90%] flex flex-col gap-10 items-center justify-center'>
      <h1 className='text-3xl font-bold'>Add a user</h1>

<form onSubmit={handleSubmit(handleFormSubmit)}
   className='border-3 w-[30%] flex flex-col gap-4 border-yellow-500 rounded-xl p-6 '  action="">
        <input {...register('name',{required:"Employee name is required"})} className='outline-0 p-4 border rounded-xl text-xl' type='name' placeholder='Emp Name'></input>
      {errors.name && <p className='text-red-600'>{errors.name.message}</p>}
        
        <input {...register('email',{required:'Employee email is required '})} className='outline-0 p-4 border rounded-xl text-xl' type='email' placeholder='Emp mail'></input>
             {errors.email && <p className='text-red-600'>{errors.email.message}</p>}

        <input {...register('Mobile',{required:"emp mobile is required",minLength:{
          value:10,message:"Min 10 digits are required"
        },maxLength:{
                    value:10,message:"Max 10 digits are required"

        } })} className='outline-0 p-4 border rounded-xl text-xl' type='number' placeholder='Mobile'></input>

              {errors.Mobile && <p className='text-red-600'>{errors.Mobile.message}</p>}

        <input {...register('designation',{required:'Designation'})} className='outline-0 p-4 border rounded-xl text-xl' type='text' placeholder='Emp designation'></input>
      
      {errors.designation && <p className='text-red-600'>{errors.designation.message}</p>}
      
        <input {...register('id',{required:'Emp id is required'})} className='outline-0 p-4 border rounded-xl text-xl' type='text' placeholder='Emp id'></input>

            {errors.id && <p className='text-red-600'>{errors.id.message}</p>}


   <div className='flex gap-10'>
    <div className='flex gap-5'>
    <p className='text-xl'>Manager</p>
    <input {...register('role',{required:"Emp role is required"})}type='radio' value='Manager'></input>
   </div>
         {errors.role && <p className='text-red-600'>{errors.role.message}</p>}

   <div className='flex gap-5'>
    <p className='text-xl'>Employee</p>
    <input type='radio' value='Employee'></input>
   </div>
   </div>

   <button className='bg-blue-600 text-white py-3  rounded-xl text-xl cursor-pointer'>Add Users</button>

</form>

    </div>
  )
}

export default Adduserform
