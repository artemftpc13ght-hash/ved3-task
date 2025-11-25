import { supabase } from "./supabase";
export default function Profile({ session }) {
  function Quit() {
    supabase.auth.signOut(); //делает запрос на выход из ЛК
  }
  console.log(session);
  return (
    <div>
      <h1>Профиль</h1>
      <button onClick={Quit}>Выйти</button>
    </div>
  );
}