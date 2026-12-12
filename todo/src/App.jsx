import { useEffect, useState } from "react";
import "./App.css";
export function App() {
  const [toDelete, setTodelete] = useState([]);
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [todo, setTodo] = useState([
    {
      message: "i will like to sleep",
      date: "2025-12-07",
      id: crypto.randomUUID(),
    },
    {
      message: "i want to go to the market",
      date: "2025-12-07",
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

  const [edit, setEdit] = useState("");
  const [editButton, setEditButton] = useState(false);
  if (!toDelete) {
    return null;
  }
  let x =
    edit &&
    todo.find((items) => {
      return items.id === edit;
    });

  let all = () => {
    if (x) {
      x.message = text;
      x.date = date;
    }
  };
  const inputText = (e) => {
    setText(e.target.value);
  };
  const inputDate = (e) => {
    setDate(e.target.value);
  };
  if (!todo) {
    return null;
  }
  const onSend = () => {
    setTodo([
      ...todo,
      {
        message: text,
        date: date,
        id: crypto.randomUUID(),
      },
    ]);
  };

  const deletethem = () => {
    let find = todo.filter((items) => {
      return !toDelete.includes(items.id);
    });
    setTodo(find);
    setTodelete([]);
  };
  console.log(todo);
  return (
    <>
      <h1>Todo</h1>
      <tr className="navi">
        <td className="one-messages">
          <nav>Messages</nav>
        </td>
        <td className="two-dates">
          <nav className="dates-nav">Dates</nav>
        </td>
        <td className="three-delete">
          <button onClick={deletethem} className="delete-button">
            Delete
          </button>
        </td>
      </tr>
      <tr className="to-input">
        <td className="one">
          <input
            className="input-text"
            onChange={inputText}
            placeholder="What are you planning to do"
            type="text"
            value={text}
          />
        </td>
        <td>
          <input onChange={inputDate} className="input-date" type="date" />
        </td>
        <td>
          <button onClick={onSend} className="send-button">
            Send
          </button>
        </td>
      </tr>
      {todo.map((items) => {
        return (
          <tr key={items.id} className="each-message">
            <td className="">
              <input
                onChange={(e) => {
                  if (e.target.checked) {
                    setTodelete([...toDelete, items.id]);
                  } else {
                    let x = toDelete.filter((item) => {
                      return item !== items.id
                    });
                    setTodelete(x)
                  }
                }}
                type="checkbox"
                name={items.id}
                id=""
              />
            </td>
            <td className="text-data">
              <p>{items.message}</p>
            </td>
            <td className="text-date">
              <p>{items.date}</p>
            </td>
            <td>
              <button
                style={{ backgroundColor: editButton ? "green" : "blue" }}
                onClick={() => {
                  if (editButton === false) {
                    setEdit(items.id);
                    setEditButton(true);
                  } else if (editButton === true) {
                    setEditButton(false);
                    all();
                    setText("");
                  }
                }}
                className="edit-button"
              >
                Edit
              </button>
            </td>
          </tr>
        );
      })}
    </>
  );
}
