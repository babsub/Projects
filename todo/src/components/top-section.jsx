import { useState } from "react";
import { BodySection } from "./body-section";
import { LastSection } from "./last-section";

export function TopSection({ todo, setTodo }) {
  const [deleted, setDelete] = useState([]);
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [restore, setRestore] = useState([]);
console.log(restore)
  if (!deleted) {
    return null;
  }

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
    if (text && date !== "") {
      setTodo([
        ...todo,
        {
          message: text,
          date: date,
          id: crypto.randomUUID(),
        },
      ]);
    }
    setText("");
    setDate("");
    setRestore(todo)
  };

  const deleteAll = () => {
    let filterTodo = todo.filter((items) => {
      return !deleted.includes(items.id);
    });
    setRestore(todo);
    setTodo(filterTodo);
    setDelete([]);
  };
  return (
    <>
      <tr className="navi">
        <td className="one-messages">
          <p>Messages</p>
        </td>
        <td className="two-dates">
          <p>Dates</p>
        </td>
        <td className="delete">
          <button onClick={deleteAll} className="delete-button">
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
      <div className="hello">
        {todo.map((items) => {
          return (
            <BodySection
              todo={todo}
              deleted={deleted}
              setDelete={setDelete}
              text={text}
              setText={setText}
              date={date}
              items={items}
              setRestore={setRestore}
            />
          );
        })}
      </div>
      <LastSection setTodo={setTodo} restore={restore} />
    </>
  );
}
