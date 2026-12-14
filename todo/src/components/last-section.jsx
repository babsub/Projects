export function LastSection({ setTodo, restore }) {
  const Restore = () => {
    if (restore.length !== 0) {
      setTodo(restore);
    }
  };
  return (
    <button className="restore-button" onClick={Restore}>
      Restore
    </button>
  );
}
