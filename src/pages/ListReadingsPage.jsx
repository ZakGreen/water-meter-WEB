import { Link } from "react-router-dom";

export default function ListReadingsPage() {
  return (
    <div>
      <h2>Список показаний</h2>
      <p>Пока список в работе. Добавь запись на странице “Добавить”.</p>
      <Link to="/create">Перейти к форме</Link>
    </div>
  );
}