import { useEffect, useState } from "react";
import { createContext } from "react";


export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const [logger, setLogger] = useState("");
  useEffect(() => {
    if (localStorage.getItem("atoken")) {
      if (localStorage.getItem("dtoken")) localStorage.removeItem("dtoken");
    }else if (localStorage.getItem("dtoken")) {
      if(localStorage.getItem("atoken")) localStorage.removeItem("atoken");
    }
  }, [logger]);

  const value = { logger, setLogger };

  return (
    <AppContext.Provider value={value}>
        {props.children}
    </AppContext.Provider>
  );
};
