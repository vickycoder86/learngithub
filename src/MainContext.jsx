import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";

export const todoContext = createContext();

const MainContext = ({ children }) => {
  const [todos, setTodos] = useState([]);

  useEffect(()=>{
    const saved=localStorage.getItem("novtodos")
    if(saved){
      const parseData=JSON.parse(saved)
      setTodos(parseData)
    }
  },[])

  const globalObj = { todos, setTodos };
  return (
    <todoContext.Provider value={globalObj}>{children}</todoContext.Provider>
  );
};

export default MainContext;
