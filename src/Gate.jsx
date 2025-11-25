import { useState } from "react";
import { supabase } from "./supabase";
import { useEffect } from "react";
import Login from "./Login";
import Profile from "./Profile";
export default function Gate() {
  const [session, setSession] = useState(undefined);
  // один раз
  useEffect(() => {
    let stop = () => {};
    async function start() {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      const { data: sub } = await supabase.auth.onAuthStateChange(
        (event, newSession) => {
          setSession(newSession);
        }
      );
      stop = () => sub.subscription.unsubscribe();
    }
    start();
    return () => stop();
  }, []);


  
  ////////////////////////////////////
  let content;
  if (session === undefined) {
    content = <div>Загрузка...</div>;
  } else if (session === null) {
    content = <Login session={session} />;
  } else {
    content = <Profile session={session} />;
  }
  return <div>{content}</div>;
}