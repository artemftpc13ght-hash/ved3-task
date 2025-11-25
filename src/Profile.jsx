import { supabase } from "./supabase";
import "./Profile.css"; // Импортируем стили
import { useState } from "react";
export default function Profile({ session }) {
  const [isEditing, setIsEditing] = useState();
  function Quit() {
    supabase.auth.signOut();
  }
  // Функция для генерации аватара по первой букве email
  const getAvatarLetter = () => {
    return session.user.email.charAt(0).toUpperCase();
  };
  //когда true значит мы нажали кнопку изменить
  //когда false значит мы видим профиль и его данные
  function changeProfile() {
    setIsEditing(true);
  }
function saveProfile() {
    setIsEditing(false);
  }
  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">{getAvatarLetter()}</div>
        <button onClick={saveProfile}>Сохранить</button>
        <h1>Профиль</h1>
        <button onClick={changeProfile}>Изменить</button>
      </div>
      {/* Попробовать сделать рабочим */}
      {isEditing ? <div className="profile-info">
        <div className="info-item">
          <span className="info-label">ID пользователя</span>
          <span className="info-value user-id">
            {session.user.id.slice(0, 8)}...
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Email</span>
          <span className="info-value">{session.user.email}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Никнейм</span>
          <span className="info-value">—</span>
        </div>
        <div className="info-item">
          <span className="info-label">ФИО</span>
          <span className="info-value">—</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">Телефон</span>
          <span className="info-value">—</span>
        </div>
        
      </div> :<div className="profile-info">
        <div className="info-item">
          <span className="info-label">ID пользователя</span>
          <span className="info-value user-id">
            {session.user.id.slice(0, 8)}...
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Email</span>
          <span className="info-value">{session.user.email}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Никнейм</span>
          <input></input>
        </div>
        <div className="info-item">
          <span className="info-label">ФИО</span>
          <input></input>
        </div>
        
        <div className="info-item">
          <span className="info-label">Телефон</span>
          <input></input>
        </div>
        
      </div>}
      <button className="logout-btn" onClick={Quit}>
        Выйти из аккаунта
      </button>
    </div>
  );
}

 /*<div className="info-item">
          <span className="info-label">Электронная почта</span>
          <span className="info-value user-email">{session.user.email}</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">Никнейм</span>
          <span className="info-value">Не указан</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">ФИО</span>
          <span className="info-value">Не указано</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">Возраст</span>
          <span className="info-value">Не указан</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">Телефон</span>
          <span className="info-value">Не указан</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">Статус</span>
          <span className="info-value">Активный</span>
        </div>
      </div>
      
      <button className="logout-btn" onClick={Quit}>
        Выйти из аккаунта
      </button>
    </div>
  );
}*/