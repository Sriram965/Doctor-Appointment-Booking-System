import { useEffect, useState } from "react";
import { createContext } from "react";
import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
  borderColor: "gray"
};

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const [logger, setLogger] = useState("");
  useEffect(() => {
    if (localStorage.getItem("atoken")) {
      //if (localStorage.getItem("dtoken")) localStorage.removeItem("dtoken");
      setLogger("Admin");
    }else if (localStorage.getItem("dtoken")) {
      //if (localStorage.getItem("atoken")) localStorage.removeItem("atoken");
      setLogger("Doctor");
    }
  }, [logger]);

  if(logger===""){
    return (<ClipLoader
            cssOverride={override}
            size={300}
            aria-label="Loading Spinner"
            data-testid="loader"
          />)
  }

  const value = { logger, setLogger };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
