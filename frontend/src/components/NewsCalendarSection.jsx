import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import './NewsCalendarSection.css';

const NEWS_EVENTS = [
  { day: '11', month: 'OCT', title: 'Sri Sharavana Baba Jayanthi Mahotsavam 2026' },
  { day: '16', month: 'OCT', title: 'Skanda Shashti Special Pooja & Abhishekam' },
  { day: '21', month: 'OCT', title: 'Annadhanam & Vidya Dhaanam Seva Day' },
  { day: '28', month: 'OCT', title: 'Pournami Special Satsang & Bhajans' },
  { day: '07', month: 'NOV', title: 'Karthigai Deepam Celebration at Palakkad Ashram' },
];

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function NewsCalendarSection() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 9, 1)); // October 2026
  const [selectedDay, setSelectedDay] = useState(28);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  };

  const calendarCells = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(d);
  }

  return (
    <section className="container news-calendar-section" aria-label="News, Events, and Calendar">
      <ScrollReveal className="row">
        {/* Left Column: News & Events */}
        <div
          className="col-md-6 news-calendar-col reveal-item is-from-left"
          style={{ '--reveal-delay': '0ms' }}
        >
          <img
            src="/images/motif-2.webp"
            alt=""
            aria-hidden="true"
            className="news-calendar-motif"
          />
          <h2 className="news-calendar-heading font-serif-heading">NEWS &amp; EVENTS</h2>

          <div className="news-card">
            <ul className="news-list">
              {NEWS_EVENTS.map((item) => (
                <li key={`${item.day}-${item.month}`} className="news-item">
                  <div className="news-item-left">
                    <div className="news-date-badge">
                      <span className="news-date-day">{item.day}</span>
                      <span className="news-date-month">{item.month}</span>
                    </div>
                    <span className="news-item-title">{item.title}</span>
                  </div>
                  <span className="news-item-arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Calendar */}
        <div
          className="col-md-6 news-calendar-col reveal-item is-from-right"
          style={{ '--reveal-delay': '280ms' }}
        >
          <img
            src="/images/motif-1.webp"
            alt=""
            aria-hidden="true"
            className="news-calendar-motif"
          />
          <h2 className="news-calendar-heading font-serif-heading">CALENDAR</h2>

          <div className="calendar-card">
            <div className="calendar-header">
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={handlePrevMonth}
                aria-label="Previous month"
              >
                &lt;
              </button>
              <h3 className="calendar-month-title">
                {MONTHS[month]} {year}
              </h3>
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={handleNextMonth}
                aria-label="Next month"
              >
                &gt;
              </button>
            </div>

            <div className="calendar-table-box">
              <div className="calendar-weekdays">
                {WEEKDAYS.map((day) => (
                  <span key={day} className="calendar-weekday">{day}</span>
                ))}
              </div>

              <div className="calendar-days-grid">
                {calendarCells.map((day, idx) => {
                  const isWeekend = idx % 7 === 0 || idx % 7 === 6;
                  return (
                    <div key={idx} className="calendar-day-cell">
                      {day !== null && (
                        <button
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`calendar-day-btn${isWeekend ? ' calendar-day-btn-weekend' : ''}${selectedDay === day ? ' calendar-day-btn-active' : ''}`}
                        >
                          {day}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
