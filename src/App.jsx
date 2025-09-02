import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Increment from "./hooks/useState/increment";
import ColorPick from "./hooks/useState/ColorPick";
import CapitalPicker from "./hooks/useState/CapitalPicker";
import InputSubmit from "./hooks/useState/InputSubmit";
import BulbOnOff from "./hooks/useState/BulbOnOff";
import DifferentColor from "./hooks/useState/DifferentColor";
import Faqs from "./hooks/useState/Faqs";
import TodoList from "./hooks/useState/TodoList";
import TodoListRemoveDElete from "./hooks/useState/TodoListRemoveDelete.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/*<ColorPicker/>*/}
      {/*<CapitalPicker/>*/}
      {/*<InputSubmit/>*/}
      {/* <DifferentColor/>*/} 
      {/*<Faqs/>*/}
      {/* <Increment/>*/}
      {/*<BulbOnOff/>*/}
      {/*<TodoList />*/}
      <TodoListRemoveDElete/>
    </>
  );
} 

export default App;
