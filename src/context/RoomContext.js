import React, {createContext, useEffect, useState} from "react"

import {roomData} from '../data'

export const RoomContext =createContext();

const RoomProvider = ({children}) => {

  const [rooms, setRooms]= useState(roomData);
  const [adulti, setAdulti]=useState('1 Adult');
  const [copil, setCopil]=useState('0 Copii');
  const [total, setTotal]=useState(0);
  const[loading, setLoading]=useState(false);
  // console.log(Number(adulti[0]));
  // console.log(Number(copil[0]));
 
  useEffect(()=>{
    setTotal(Number(adulti[0])+Number(copil[0]))
  },[adulti, copil]);

  // console.log(total)

  const handleClick= (e) => {
    e.preventDefault();
     setLoading(true)

    // filter rooms based on total person
    const newRooms =roomData.filter((room)=> {
      return total <= room.maxPerson
    });
    setTimeout(()=>{
      setRooms(newRooms);
      setLoading(false)
    },3000)
  
  }; 
  
  return (
    <RoomContext.Provider value={{rooms, adulti,setAdulti, copil, setCopil, handleClick,loading}}>
      {children}</RoomContext.Provider>
  )
}
export default RoomProvider;