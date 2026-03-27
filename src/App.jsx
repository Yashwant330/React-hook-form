import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import UserCard from './Components/userCard'
import Adduserform from './Components/Adduserform'

const App = () => {


  let[user,setUser]=useState([])
  let[toggle,setToggle]=useState(false)
  
   console.log('users',user)
  return (
    <div className='h-screen p-5'>
          <Navbar setToggle={setToggle} />
      {toggle ? (
        <Adduserform setUser={setUser} setToggle={setToggle}/>
      ) : (
        
          <div className='h-[90%] mt-7 grid grid-cols-[1fr_1fr_1fr_1fr] gap-5'>
         {user.map((elem)=>(<UserCard key={elem.emp_id} user={elem}/>))}
          </div>
       
      )}
     </div>
  )
}


export default App