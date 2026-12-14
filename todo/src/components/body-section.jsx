import { useState } from "react";

export function BodySection({
  todo,
  deleted,
  setDelete,
  text,
  date,
  setText,
  items,
  setRestore,
}) {
  const [edit, setEdit] = useState("");
  const [editButton, setEditButton] = useState(false);


  const toEdit = () => {

    const findEdit = todo.find((items) => {
      return items.id === edit;
    });
    if (findEdit && text !== "" && date !== "") {
      findEdit.message = text;
      findEdit.date = date;
    }
  };

  return (
    <>
      <tr key={items.id} className="each-message">
        <td className="checker">
          <input
            onChange={(e) => {
              if (e.target.checked) {
                setDelete([...deleted, items.id]);
              } else {
                let x = deleted.filter((item) => {
                  return item !== items.id;
                });
                setDelete(x);
              }
            }}
            type="checkbox"
            name={items.id}
            id=""
          />
        </td>
        <td className="text-data">
          <p className="message">{items.message}</p>
        </td>
        <td className="text-date">
          <p>{items.date}</p>
        </td>
        <td className="edit">
          <button
            style={{ backgroundColor: editButton ? "green" : "blue" }}
            onClick={() => {
              if (editButton === false) {
                setRestore(todo.map((items)=>({...items})))
                setEdit(items.id);
                setEditButton(true);
              } else if (editButton === true) {
                setEditButton(false);
                toEdit();
                setText("");
              }
            }}
            className="edit-button"
          >
            Edit
          </button>
        </td>
      </tr>
    </>
  );
}
