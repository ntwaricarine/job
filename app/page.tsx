"use client";

import { useEffect, useMemo, useState } from "react";
import { AlarmClock, ArrowRight, CalendarDays, Check, CheckCircle2, Circle, Clock3, Plus, Sparkles, TimerReset, Trash2 } from "lucide-react";

type Task = { id: number; title: string; time: string; done: boolean };

const starterTasks: Task[] = [
  { id: 1, title: "Tegura gahunda y’umunsi", time: "08:00", done: true },
  { id: 2, title: "Igihe cyo kwiga no gukora", time: "10:00", done: false },
  { id: 3, title: "Kuruhuka gato", time: "13:00", done: false },
];

export default function Home() {
  const [now, setNow] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>(starterTasks);
  const [newTask, setNewTask] = useState("");
  const [newTime, setNewTime] = useState("15:00");
  const [focus, setFocus] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const clock = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => setFocus((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(tick);
  }, [running]);

  useEffect(() => {
    if (focus === 0) setRunning(false);
  }, [focus]);

  const timeText = new Intl.DateTimeFormat("rw-RW", {
    timeZone: "Africa/Kigali", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
  }).format(now);
  const dateText = new Intl.DateTimeFormat("rw-RW", {
    timeZone: "Africa/Kigali", weekday: "long", day: "numeric", month: "long", year: "numeric",
  }).format(now);
  const completed = tasks.filter((task) => task.done).length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const focusText = useMemo(() => {
    const m = Math.floor(focus / 60).toString().padStart(2, "0");
    const s = (focus % 60).toString().padStart(2, "0");
    return m + ":" + s;
  }, [focus]);

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((items) => [...items, { id: Date.now(), title: newTask.trim(), time: newTime, done: false }].sort((a, b) => a.time.localeCompare(b.time)));
    setNewTask("");
  }

  function toggleTask(id: number) {
    setTasks((items) => items.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><Clock3 size={21} /></span><span>igihe<span className="brand-dot">.</span></span></a>
        <div className="nav-right"><span className="live-dot" /> Kigali, Rwanda <span className="nav-divider" /> <span className="date-short">{dateText}</span></div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} /> FATA IGIHE CYAWE NEZA</div>
          <h1>Igihe cyawe,<br /><span>amahitamo yawe.</span></h1>
          <p>Tegura umunsi wawe, kurikirana amasaha kandi ugere ku ntego zawe intambwe ku yindi.</p>
          <a className="hero-link" href="#planner">Tangira gutegura <ArrowRight size={17} /></a>
        </div>
        <div className="clock-card">
          <div className="clock-label"><span className="live-dot" /> IGIHE KIRIHO — KIGALI</div>
          <div className="digital-time">{timeText}</div>
          <div className="clock-date">{dateText}</div>
          <div className="clock-bottom"><span><span className="sun-symbol">☀</span> Africa/Kigali</span><span>UTC +2</span></div>
        </div>
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      </section>

      <section className="stats-grid">
        <article className="stat-card"><div className="stat-icon purple"><CalendarDays size={19} /></div><div><span className="stat-label">IBIKORWA BY'UMUNSI</span><strong>{tasks.length.toString().padStart(2, "0")}</strong><small>Gahunda yawe uyu munsi</small></div></article>
        <article className="stat-card"><div className="stat-icon green"><CheckCircle2 size={19} /></div><div><span className="stat-label">BYARANGIYE</span><strong>{completed.toString().padStart(2, "0")}</strong><small>{progress}% byarangiye</small></div></article>
        <article className="stat-card"><div className="stat-icon orange"><AlarmClock size={19} /></div><div><span className="stat-label">IGIHE CYO KWIBANDA</span><strong>25 <em>min</em></strong><small>Uburyo bwa Pomodoro</small></div></article>
      </section>

      <section className="content-grid" id="planner">
        <article className="panel planner-panel">
          <div className="panel-heading"><div><div className="eyebrow dark-eyebrow">GAHUNDA YAWE</div><h2>Uyu munsi</h2></div><span className="today-pill"><span className="live-dot" /> Uyu munsi</span></div>
          <div className="progress-wrap"><div className="progress-info"><span>Iterambere ry'umunsi</span><strong>{progress}%</strong></div><div className="progress-track"><div className="progress-fill" style={{ width: progress + "%" }} /></div></div>
          <div className="task-list">
            {tasks.length === 0 && <p className="empty-state">Nta gikorwa kirashyirwaho. Ongeraho gahunda yawe ya mbere.</p>}
            {tasks.map((task) => <div className={"task-row " + (task.done ? "task-done" : "")} key={task.id}>
              <button className="check-button" onClick={() => toggleTask(task.id)} aria-label="Hindura uko igikorwa gihagaze">{task.done ? <CheckCircle2 size={21} /> : <Circle size={21} />}</button>
              <span className="task-time">{task.time}</span><span className="task-title">{task.title}</span>
              <button className="delete-button" onClick={() => setTasks((items) => items.filter((item) => item.id !== task.id))} aria-label="Siba igikorwa"><Trash2 size={16} /></button>
            </div>)}
          </div>
          <form className="add-form" onSubmit={addTask}>
            <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Andika igikorwa gishya..." aria-label="Igikorwa gishya" />
            <input type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} aria-label="Isaha y'igikorwa" />
            <button type="submit" aria-label="Ongeraho igikorwa"><Plus size={19} /> <span>Ongeraho</span></button>
          </form>
        </article>

        <article className="panel focus-panel">
          <div className="eyebrow dark-eyebrow">IGIHE CYO KWIBANDA</div><h2>Pomodoro timer</h2>
          <p className="focus-description">Fata iminota 25 ukore ikintu kimwe utarangaye.</p>
          <div className="timer-ring"><div className="timer-inner"><TimerReset size={20} /><strong>{focusText}</strong><span>IGIHE GISIGAYE</span></div></div>
          <div className="timer-actions"><button className="start-button" onClick={() => setRunning(!running)}>{running ? "Hagarika gato" : "Tangira"}</button><button className="reset-button" onClick={() => { setRunning(false); setFocus(25 * 60); }} aria-label="Subizaho igihe"><TimerReset size={18} /></button></div>
          <div className="focus-tip"><Sparkles size={16} /><span>Inama: Kurangiza ikintu kimwe ni byiza kurusha gutangira byinshi.</span></div>
        </article>
      </section>
      <footer><span className="footer-brand">igihe<span className="brand-dot">.</span></span><span>Genzura igihe cyawe. Utegeke ejo hawe.</span><span>© {now.getFullYear()} Igihe</span></footer>
    </main>
  );
}
