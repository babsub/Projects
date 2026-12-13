import { useState } from "react";
import "./App.css";
import { TopSection } from "./components/top-section";
export function App() {
  const [todo, setTodo] = useState([
    {
      message:
        "i will like to sleep, i am always right also because i am a genius",
      date: "2025-12-07",
      id: crypto.randomUUID(),
    },
    {
      message:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Earum harum voluptatum laboriosam, dignissimos repudiandae asperiores fugit accusamus adipisci quo qui quibusdam fuga incidunt sequi ratione vero natus ipsum esse architecto!",
      date: "2026-12-12",
      id: crypto.randomUUID(),
    },
    {
      message: "i want to go shopping",
      date: "2025-12-07",
      id: crypto.randomUUID(),
    },
    {
      message: "i want to call mommy",
      date: "2025-12-07",
      id: crypto.randomUUID(),
    },
  ]);

 
 
  
  const Restore = () => {
    setTodo(restore);
  };
  return (
    <div className="all">
      <h1>Todo</h1>
      <TopSection todo={todo} setTodo={setTodo}/>
      
      <button className="restore-button" onClick={Restore}>
        Restore
      </button>
    </div>
  );
}
