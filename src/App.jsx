
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Increment from "./hooks/useState/increment";
import ColorPick from "./hooks/useState/ColorPick";
import CapitalPicker from "./hooks/useState/CapitalPicker";
import InputSubmit from "./hooks/useState/InputSubmit";
import BulbOnOff from "./hooks/useState/BulbOnOff";
import DifferentColor from "./hooks/useState/DifferentColor";
import Faqs from "./hooks/useState/Faqs";
import TodoList from "./hooks/useState/TodoList";
import TodoListRemoveDElete from "./hooks/useState/TodoListRemoveDelete.jsx";
import ApiCalling from "./hooks/useEffect/apiCalling.jsx";
import Search from "./hooks/useEffect/Search.jsx";
import DataSearching from "./hooks/useState/DataSearching.jsx";
import TodoApp from "./hooks/useState/TodoApp.jsx";
import FormValidation from "./hooks/useState/FormValidation.jsx";
import Installment from "./hooks/useState/Installment.jsx";



function App() {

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
      {/*<TodoListRemoveDElete/>*/}
      {/*<ApiCalling/>*/}
      {/*<Search/>*/}
      <DataSearching/>
      {/* <TodoApp/> */}
      {/*<FormValidation/>*/}
      {/* <Installment/> */}
    </>
  );
} 

export default App;
