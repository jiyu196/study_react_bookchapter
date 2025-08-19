import React, {useState , useCallback} from "react";
import ThemeContext from "./ThemeContext";
import MainContent from "./MainContent";
import Dummy from "./Dummy";

function DarkOrLight() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = useCallback(() => {
    if(theme == "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, [theme]);

  return(
      <ThemeContext.Provider value={{theme, toggleTheme}}>
        <Dummy/>
      </ThemeContext.Provider>
  );
}
export default DarkOrLight;