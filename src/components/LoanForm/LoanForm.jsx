import React from 'react'
import { useState } from 'react'
import Modal from '../Modal'


export default function LoanForm() {






  const handleClick = (e) => {
    e.preventDefault();

     alert('qsdqsd');
   
  
    
  }

    const [inputValue, setInputValue] =  useState({
      name: "",
      phoneNumber: "",
      age: "",
      isEmployee: false,
      salaryAmount: false,
    })

  return (
    <div className='container'>
      
      <h1>Requestion a Loan</h1>
      <hr />
      <form>

        <label >Name:</label>
        <input type="text" name="" id="" placeholder='Your Name' value={inputValue.name} onChange={(e) => setInputValue({...inputValue, name: e.target.value})} />

        <label >Phone Number:</label>
        <input type="number" name="" id="" placeholder='Your Phone Number' value={inputValue.phoneNumber} 
        onChange={(e) => setInputValue({...inputValue, phoneNumber: e.target.value})}
        />

        <label >Age:</label>
        <input type="number" name="" id="" placeholder='Your Age' value={inputValue.age} 
        onChange={(e) => setInputValue({...inputValue, age: e.target.value})}
        />

      <label style={{
        marginTop:"30px",

      }} >Are you An Employee?</label>
      <input type="checkbox" name="" id="" checked={inputValue.isEmployee} 
      onChange={(e) => setInputValue({...inputValue, isEmployee: e.target.checked})}
      />

      <label>Slary</label>
      <select name="" id="" 
      value={inputValue.salaryAmount}
      onChange={(e) => setInputValue({...inputValue, salaryAmount: e.target.value})}
      
      >
        <option selected >Chose here</option>
      <option >less than 500$</option>
      <option >between  1000$</option>
      <option >More than 1500$</option>
      </select>

      <button disabled={inputValue.name == "" || inputValue.phoneNumber == "" || inputValue.age == ""  } type='submit' onClick={handleClick} >Submit</button>
      </form>

      {/*<Modal/>*/ }
      
    </div>
  )
}
