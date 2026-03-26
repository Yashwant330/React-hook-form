import React from 'react'

const userCard = () => {
  return (
    <div className='w-[20%] h-[70%] border rounded-xl p-4 flex flex-col gap-4'>
      <div className='h-50 w-50 flex flex-col  rounded-full overflow-hidden'>
        <img className='w-full self-center border' src="https://images.unsplash.com/photo-1636007596622-90bf5679f5dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Ym9keWJ1aWxkaW5nfGVufDB8fDB8fHww" alt="" />
      </div>
      <div className='flex flex-col gap-1'>
        <p className='text-yellow-300 text-xl font-semibold'>Yashwant Halwai</p>
        <p className='text-xl text-gray-400'>yashwantt161@gmail.com</p>
        <p>Designation</p>
        <p>Company_id</p>
      </div>
      <div className='flex w-full justify-around gap-3'>
        <button className='w-[50%] py-2 rounded-2xl border border-green-600 text-green-600 cursor-pointer'>Update</button>
        <button className='w-[50%] py-2 rounded-2xl border border-red-600 text-red-600 cursor-pointer'>Remove</button>
      </div>
    </div>
  )
}

export default userCard
