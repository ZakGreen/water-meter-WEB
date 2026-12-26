import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addReading } from "../storage/readingsStorage";
import { createEmptyReading, MeterType } from "../types/meterReading";

function monthsList() {
  const res = [];
  const d = new Date();
  d.setDate(1);
  for (let i = 0; i < 12; i++) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    res.push(`${yyyy}-${mm}`);
    d.setMonth(d.getMonth() + 1);
  }
  return res;
}

export default function CreateReadingPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(() => createEmptyReading());
  const [errors, setErrors] = useState({});

  const months = useMemo(() => monthsList(), []);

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

    addReading({
      ...form,
      value: Number(form.value),
      status: "submitted",
      createdAt: new Date().toISOString(),
    });

    navigate("/readings");
  }

  return (
    <div>
      <h2>Добавить показание</h2>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 520 }}>
        <label>
          Лицевой счёт (текст)
          <input value={form.accountNumber} onChange={e => setField("accountNumber", e.target.value)} />
          {errors.accountNumber && <div style={{ color: "crimson" }}>{errors.accountNumber}</div>}
        </label>

        <label>
          Адрес (текст)
          <input value={form.address} onChange={e => setField("address", e.target.value)} />
          {errors.address && <div style={{ color: "crimson" }}>{errors.address}</div>}
        </label>

        <label>
          Тип счётчика (dropdown)
          <select value={form.meterType} onChange={e => setField("meterType", e.target.value)}>
            <option value={MeterType.COLD}>Холодная вода</option>
            <option value={MeterType.HOT}>Горячая вода</option>
          </select>
        </label>

        <label>
          Месяц (dropdown)
          <select value={form.month} onChange={e => setField("month", e.target.value)}>
            {months.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>

        <label>
          Показание (число)
          <input value={form.value} onChange={e => setField("value", e.target.value)} placeholder="например 123" />
          {errors.value && <div style={{ color: "crimson" }}>{errors.value}</div>}
        </label>

        <label>
          Комментарий (текст)
          <input value={form.comment} onChange={e => setField("comment", e.target.value)} />
        </label>

        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
}
