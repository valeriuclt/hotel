import React, {useState} from "react"

import DatePicker from "react-datepicker";
import 'react-datepicker/dist/react-datepicker.module.css'
import '../datepicker.css';

import {BsCalendar} from 'react-icons/bs'




const CheckOut = () => {
  const[endDate, setendDate] = useState(false);
  
  return (
 
   
      
      <div className="relative bg-white flex items-center justify-end h-full w-full ">
      
      <div className="absolute  z-10 pr-8"> 
        <div className="text-accent text-base  ">
          <BsCalendar />
        </div>
      </div>
        <DatePicker
        className="w-full h-full"
        selected = {endDate}
      placeholderText="Check out"
      onChange={(date)=> setendDate(date)}
  />
      
      </div> 
      )
}
export default CheckOut