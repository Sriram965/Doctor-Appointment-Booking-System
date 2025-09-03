import { useState } from "react";
import { createContext } from "react";

export const AppContext=createContext();

export const  AppContextProvider=(props)=>{
    // const [loggedIn,setLoggedIn]=useState(false);

     const value={};

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}