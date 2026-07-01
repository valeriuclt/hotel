import React, {useState} from "react"

import DatePicker from "react-datepicker";

import { Menu } from "@headlessui/react";
import 'react-datepicker/dist/react-datepicker.module.css'
import '../datepicker.css';

import {BsCalendar} from 'react-icons/bs'


const CheckIn = () => {

  const[startDate, setStartDate] = useState(false);
  return (
    
    // <Menu as='div'className="relative flex items-center  w-full h-full justify-end ">
    <Menu as='div'className="w-full h-full bg-white  flex items-center justify-end  ">
    
    <div className="absolute z-10 pr-8">
      <div className="text-accent text-base">
        <BsCalendar />
      </div>
    </div>
      <DatePicker
      className="w-full h-full"
      selected = {startDate}
    placeholderText="Check in"
    onChange={(date)=> setStartDate(date)}
/>
    
    </Menu> 
    )
}
export default CheckIn