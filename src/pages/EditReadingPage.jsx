import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getReadingById, updateReading } from "../storage/readingsStorage.js";
import { MeterType } from "../types/meterReading.js";

export default function EditReadingPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const existing = getReadingById(id);
  const [form, setForm] = useState(() => (existing ? { ...existing, value: String(existing.value) } : null));
  const [errors, setErrors] = useState({});

  if (!existing || !form) return <div>Запись не найдена</div>;

  function setField(name, value) {
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function validate() {
    const e = {};
    if (!form.accountNumber.trim()) e.accountNumber = "Введите лицевой счёт";
    if (!form.address.trim()) e.address = "Введите адрес";
    if (form.value === "" || Number.isNaN(Number(form.value))) e.value = "Введите число";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    updateReading(id, {
      ...form,
      value: Number(form.value),
    });

    navigate(`/readings/${id}`);
  }

  return (
    <div>
      <h2>Редактирование</h2>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 520 }}>
        <label>
          Лицевой счёт
          <input value={form.accountNumber} onChange={e => setField("accountNumber", e.target.value)} />
          {errors.accountNumber && <div style={{ color: "crimson" }}>{errors.accountNumber}</div>}
        </label>

        <label>
          Адрес
          <input value={form.address} onChange={e => setField("address", e.target.value)} />
          {errors.address && <div style={{ color: "crimson" }}>{errors.address}</div>}
        </label>

        <label>
          Тип счётчика
          <select value={form.meterType} onChange={e => setField("meterType", e.target.value)}>
            <option value={MeterType.COLD}>Холодная вода</option>
            <option value={MeterType.HOT}>Горячая вода</option>
          </select>
        </label>

        <label>
          Месяц
          <input value={form.month} onChange={e => setField("month", e.target.value)} placeholder="YYYY-MM" />
        </label>

        <label>
          Показание
          <input value={form.value} onChange={e => setField("value", e.target.value)} />
          {errors.value && <div style={{ color: "crimson" }}>{errors.value}</div>}
        </label>

        <label>
          Комментарий
          <input value={form.comment} onChange={e => setField("comment", e.target.value)} />
        </label>

        <button type="submit">Сохранить</button>
      </form>

      <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
        <Link to={`/readings/${id}`}>Отмена</Link>
        <Link to="/readings">К списку</Link>
      </div>
    </div>
  );
}