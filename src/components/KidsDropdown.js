import React, {useContext} from "react"

import {RoomContext}from '../context/RoomContext';
import { Menu } from "@headlessui/react";
import { BsChevronDown } from "react-icons/bs";


const lis =[
  {name: '0 Copii'},
  {name: '1 Copil'},
  {name: '2 Copii'},
  {name: '3 Copii'},
]

const KidsDropdown = () => {

const {copil, setCopil}=useContext(RoomContext)
  return (
    <Menu as='div' className='w-full h-full bg-white relative'>
      {/* butounul */}
      <Menu.Button className='w-full h-full flex items-center justify-between px-8'>
       {copil === '0 Copii' ? ' No kids': copil}
        <BsChevronDown className="text-base text-accent-hover" />
      </Menu.Button>

      {/* selectia */}
<Menu.Items as='ul' className='bg-white absolute w-full flex flex-col z-40'>
  {lis.map((li,index)=> {
    return  <Menu.Item
     onClick={()=> setCopil(li.name )}
     as='li'
     className='border-b last-of-type:border-b-0 h-12 hover:bg-accent hover:text-white w-full flex justify-center items-center cursor-pointer '
      key={index}>{li.name}</Menu.Item>
  })}
</Menu.Items>

      </Menu>
  )
}
 
export default KidsDropdown