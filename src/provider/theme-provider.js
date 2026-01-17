"use client"

import {ThemeProvider} from "next-theme";

export const Provider = ({children, ...props})=>{
  return <ThemeProvider {...props}>{children}</ThemeProvider>
}