import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteReading, getReadings } from "../storage/readingsStorage.js";

export default function ListReadingsPage() {
  const [items, setItems] = useState([]);

  function load() {
    setItems(getReadings());
  }

  useEffect(() => {
    load();
  }, []);

  function onDelete(id) {
    if (!confirm("Удалить запись?")) return;
    deleteReading(id);
    load();
  }

  return (
    <div>
      <h2>Список показаний</h2>

      {items.length === 0 ? (
        <p>
          Пока нет записей. <Link to="/create">Добавить первую</Link>
        </p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>Месяц</th>
              <th>Лиц. счёт</th>
              <th>Адрес</th>
              <th>Тип</th>
              <th>Показание</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {items.map(x => (
              <tr key={x.id}>
                <td>{x.month}</td>
                <td>{x.accountNumber}</td>
                <td>{x.address}</td>
                <td>{x.meterType}</td>
                <td>{x.value}</td>
                <td style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Link to={`/readings/${x.id}`}>Просмотр</Link>
                  <Link to={`/readings/${x.id}/edit`}>Редактировать</Link>
                  <button onClick={() => onDelete(x.id)}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}