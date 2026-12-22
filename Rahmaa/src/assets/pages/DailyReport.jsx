import React, { useState } from 'react';

const INITIAL_TASKS = [
  { id: 'wake-up', label: 'أصحى', emoji: '🌙', done: false },
  { id: 'brush-teeth', label: 'أغسل أسناني', emoji: '🪥', done: false },
  { id: 'breakfast', label: 'الفطار', emoji: '🍳', done: false },
  { id: 'missions', label: 'أنا أتممت المهمات', emoji: '⭐', done: false },
  { id: 'played-today', label: 'أنا لعبت النهاردة', emoji: '🧸', done: false },
];

const DailyReport = ({
  onBack,
  onOpenActivities,
  onOpenDoctorReport,
  onEarnStars,
}) => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [newTaskText, setNewTaskText] = useState('');
  const [awardedIds, setAwardedIds] = useState({});

  const completedCount = tasks.filter((task) => task.done).length;
  const progressPercent = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const handleToggleTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;
        const nextDone = !task.done;

        if (nextDone && !awardedIds[taskId] && onEarnStars) {
          setAwardedIds((prev) => ({ ...prev, [taskId]: true }));
          onEarnStars(5, 'daily-report');
        }

        return { ...task, done: nextDone };
      })
    );
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) return;

    const customTask = {
      id: `custom-${Date.now()}`,
      label: trimmed,
      emoji: '✨',
      done: false,
    };

    setTasks((prev) => [...prev, customTask]);
    setNewTaskText('');
  };

  return (
    <div dir="rtl" className="mobile-container desktop-shell dr-page">
      <div className="dr-content-wrap">
        <div className="page-header dr-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="dr-top-tag">تقرير اليوم</span>
        </div>

        <div className="dr-hero">
          <h1 className="page-title dr-main-title">تقرير اليوم</h1>
          <p className="page-subtitle dr-subtitle">
            أنهيت {completedCount} من {tasks.length} خطوات اليوم
          </p>
        </div>

        <div className="daily-report-grid">
          <div className="report-list">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                className={`report-task-row ${task.done ? 'is-done' : ''}`}
                onClick={() => handleToggleTask(task.id)}
              >
                <span className="report-task-emoji">{task.emoji}</span>

                <span className="report-task-label">{task.label}</span>

                <span
                  aria-hidden="true"
                  className={`report-check-circle ${task.done ? 'is-checked' : ''}`}
                >
                  {task.done ? '✓' : ''}
                </span>
              </button>
            ))}
          </div>

          <div className="daily-report-side">
            <div className="dr-progress-card">
              <div className="dr-progress-header">
                <span>إنجاز اليوم</span>
                <span className="dr-progress-percent">{progressPercent}%</span>
              </div>

              <div className="dr-progress-track">
                <div
                  className="dr-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <form onSubmit={handleAddTask} className="dr-add-form">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="أضف خطوة جديدة... مثل: أنا شربت"
                aria-label="أضف خطوة جديدة"
                className="dr-add-input"
              />
              <button type="submit" className="dr-add-btn">
                + إضافة
              </button>
            </form>

            <div className="report-sections">
              <button
                type="button"
                className="report-link-card"
                onClick={onOpenActivities}
              >
                <span className="report-link-icon">📋</span>
                <span>أنشطتي</span>
              </button>
              <button
                type="button"
                className="report-link-card"
                onClick={onOpenDoctorReport}
              >
                <span className="report-link-icon">🩺</span>
                <span>تقرير الدكتور</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyReport;