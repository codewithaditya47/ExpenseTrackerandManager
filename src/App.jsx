import React from 'react'
import { useState } from 'react';

const App = () => {

  const [Amount, setAmount] = useState(0)
  const [Date, setDate] = useState('01-01-0000')
  const [Spent, setSpent] = useState('')
  const [Total, setTotal] = useState(0)
  const [Details, setDetails] = useState([])
  function SubmitHandler(e){
    e.preventDefault();
    console.log("Form Submitted.");
    const detail=[...Details];
    detail.push({Amount,Date,Spent});
    let sum=Total;
    sum=sum+Amount;
    setTotal(sum);
    setDetails(detail);
    setAmount('');
    setDate('01-01-0000');
    setSpent('');

  }
  return (
    <div className='min-h-screen w-full lg:flex  bg-black'>
       <form onSubmit={(e)=>{
        SubmitHandler(e)
       }} className='flex flex-col'>
        <h1 className='text-white font-bold text-5xl p-3 border-2  border-white rounded-2xl m-2'>Expense Tracker</h1>
        <input type="text" inputMode='number' className='text-white font-bold text-2xl m-3 p-3  border-5 rounded outline-none' value={Amount}
         onChange={(e)=>{
          setAmount(Number(e.target.value));
        }} placeholder='Enter the Amount spend'/>
        <input type="text"  className='text-white font-bold text-2xl border-5  m-3 p-3 rounded outline-none'  value={Date}
        onChange={(e)=>{
          setDate(e.target.value);
        }}
        placeholder='Enter the date' />
        <input type="text" className='text-white font-bold text-2xl m-3 p-3 border-5 rounded outline-none'  value={Spent} 
        onChange={(e)=>{
          setSpent(e.target.value);
        }}  
        placeholder="Where did you spent?" />
        <button className='text-white font-bold text-2xl active:bg-red-800  m-3 p-5  bg-red-500 rounded  outline-none'>Submit</button>
       </form>
       <div className='border-white border-l-3'>
        <h1 className='text-white font-bold text-5xl border-3 rounded-2xl m-2 p-2 border-white m-3'>Your Total Amount : {Total}</h1>
        <div className='flex flex-col gap-3'>
          {Details.map((elem,idx)=>{
            return <div key={idx} className='bg-black h-15 w-[58vw] ml-3 rounded flex justify-center gap-2'>
              <div className='bg-orange-500 w-1/2 text-white font-bold rounded p-3'>Amount :{elem.Amount}</div>
              <div className='bg-green-300 w-1/2 text-white font-bold rounded p-3'>Date :{elem.Date}</div>
              <div className='bg-blue-500 w-1/2 text-white font-bold rounded p-3'>Where? :{elem.Spent}</div>
            </div>
          })}
           
           

        </div>
       </div>
    </div>
  )
}

export default App