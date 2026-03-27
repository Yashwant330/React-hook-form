import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='h-[10%] bg-gray-700 px-10 flex items-center justify-between'>
      <div className='h-[80%]'>
        <img className='h-full' src="https://imgs.search.brave.com/aqibvNMWccwOdVvYL6pkq3MeDEIGyO1AZEIDekIRfyA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjkv/Njc0Lzk1OS9zbWFs/bC9hLW1pbmltYWxp/c3QtaWxsdXN0cmF0/aW9uLXJlcHJlc2Vu/dGluZy1hLXBlcnNv/bi1mZWF0dXJpbmct/YS1zaW1wbGUtZGVz/aWduLXdpdGgtc29m/dC1jb2xvcnMtaXNv/bGF0ZWQtb24tdHJh/bnNwYXJlbnQtYmFj/a2dyb3VuZC1mcmVl/LXBuZy5wbmc" alt="" />
      </div>
      <div className='flex items-center text-2xl font-semibold gap-10'>
        <p>HOME</p>
        <p>ABOUT</p>
        <p>CONTACT</p>
      </div>
      <div>
        <button onClick={()=>setToggle(prev=> !prev)}

         className='border px-5 px-3 cursor-pointer text-xl rounded-3xl bg-blu'>Add User </button>
      </div>
    </div>
  )
}

export default Navbar
