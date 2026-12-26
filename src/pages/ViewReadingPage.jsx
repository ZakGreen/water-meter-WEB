import { Link, useParams } from "react-router-dom";
import { getReadingById } from "../storage/readingsStorage.js";

export default function ViewReadingPage() {
  const { id } = useParams();
  const item = getReadingById(id);

  if (!item) return <div>Запись не найдена</div>;

  return (
    <div>
      <h2>Просмотр</h2>

      <div style={{ display: "grid", gap: 8 }}>
        <div><b>Месяц:</b> {item.month}</div>
        <div><b>Лицевой счёт:</b> {item.accountNumber}</div>
        <div><b>Адрес:</b> {item.address}</div>
        <div><b>Тип:</b> {item.meterType}</div>
        <div><b>Показание:</b> {item.value}</div>
        <div><b>Комментарий:</b> {item.comment || "—"}</div>
        <div><b>Создано:</b> {item.createdAt}</div>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
        <Link to={`/readings/${item.id}/edit`}>Редактировать</Link>
        <Link to="/readings">Назад к списку</Link>
      </div>
    </div>
  );
}