import React,{useState,useContext,createContext} from 'react'

const ThemeContext=createContext()
export default function UseContext() {
 
     const [theme, setTheme] = useState("light");

     const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  return (
     <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "#fff" : "#333",
          color: theme === "light" ? "#000" : "#fff",
          height: "100vh",
          textAlign: "center",
          paddingTop: "50px",
        }}
      >
        <h1>{theme.toUpperCase()} MODE</h1>
        <button onClick={toggleTheme}>Toggle Theme</button>
        <Child />
      </div>
    </ThemeContext.Provider>
  );
}

function Child() {
  const { theme } = useContext(ThemeContext);

  return <h2>The current theme is {theme}</h2>;
}
  