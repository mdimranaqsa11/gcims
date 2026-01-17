"use client"

import React, { useEffect, useState } from 'react'
import useTheme from 'next-theme'
import {MoonIcon, SunIcon } from 'lucide-react'

function ModeToggle() {
  const {theme, setTheme} = useTheme();
  const [systemTheme, setSystemTheme] = useState("light");

  useEffect(()=>{
    const meidaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e)=>{
       setSystemTheme(e.matches ? 'dark' : 'light')
    }

    meidaQuery.addEventListener("change", handleChange);

    return  ()=> meidaQuery.removeEventListener("change", handleChange)

  }, [])
    
  const SWITCH = ()=>{
    alert("hallo salman!")
    switch (theme) {
      case "light": {
        setTheme("dark");
        return;
      }

      case "dark": {
        setTheme("light");
        return;
      }

      case "system": {
        setTheme(systemTheme === "system" ? "dark" : "light");
        return;
      }
    
      default:{
        return;
      }        
    }
  } 

  return (
    <div onClick={SWITCH}>
      <button>
        <MoonIcon/>
      </button>
      <button>
        <SunIcon/>
      </button>
    </div>
  )
}

export default ModeToggle