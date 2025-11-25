import Login from "./Login";
import { supabase } from "./supabase";
import Gate from "./Gate";
import { useState } from "react";
import { useEffect } from "react";
//select - получить
function App () {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState();
  const [text, setText] = useState();
  //---111111111111--------
  //---2222222222--------
  async function handleSend() {
    //отправляем в БД задачу и сразу ее заби
    const { data } = await supabase
      .from("tasks")
      .insert({ title: title, text: text })
      .select()
      .single();
    //вывод свежей задачи на сайт
    setTasks((prev) => {
      return [...prev, data];
    });
    setText ("");
    setTitle ("");

  }
    //стартовая подгрузка задач на сайт из БД
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.from("tasks").select("*");
      setTasks(data);
    }
    loadData();
  }, []);
   async function handleDelete(taskId) {
    await supabase.from("tasks").delete().eq("id", taskId);
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }
  return (
   <div>
   <ul>
        {tasks.map((item) => (
          <div>
            <p>{item.title}</p>
            <p>{item.text}</p>
            <button
              onClick={() => {
                handleDelete(item.id);
              }}
            >
              ❌
            </button>
          </div>
        ))}
      </ul>
      <input
      value={title}
        onChange={(event) => {
          setTitle(event.target.value);
        }}
      ></input>
      <input
      value={text}
        onChange={(event) => {
          setText(event.target.value);
        }}
      ></input>
      <button onClick={handleSend}>Отправить</button>
   </div>
  );
}
export default App;