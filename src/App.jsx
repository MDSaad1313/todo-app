import AddTodo from "./Components/AddTodo";
import AppName from "./Components/AppName";
import ListItem1 from "./Components/ListItem1";
import ListItem2 from "./Components/ListItem2";
import "./App.css";

function App() {
  return (
    <center className="todo container ">
      <AppName />
      <AddTodo />
      <div className="items-container">
        <ListItem1 />
        <ListItem2 />
      </div>
    </center>
  );
}

export default App;
