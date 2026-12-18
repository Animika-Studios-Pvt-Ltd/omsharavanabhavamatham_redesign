import React, { useEffect, useMemo, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { getUpcomingEvents, parseEventsCsv } from '../data/eventsData';
import './NewsCalendarSection.css';

const INITIAL_EVENTS = getUpcomingEvents(null);

function getInitialMonthDate(events) {
  if (events.length > 0) {
    const [y, m] = events[0].date.split('-').map(Number);
    return new Date(y, m - 1, 1);
  }
  return new Date(2027, 0, 1);
}

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function NewsCalendarSection() {
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [currentDate, setCurrentDate] = useState(() => getInitialMonthDate(INITIAL_EVENTS));
  const [selectedDateISO, setSelectedDateISO] = useState(null);

  const eventDates = useMemo(() => new Set(events.map((ev) => ev.date)), [events]);

  const newsListRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/images/events-2027-cleaned.csv')
      .then((res) => (res.ok ? res.text() : null))
      .then((csvText) => {
        if (cancelled || !csvText) return;
        const parsed = parseEventsCsv(csvText);
        if (parsed.length > 0) {
          const nextEvents = getUpcomingEvents(null, parsed);
          setEvents(nextEvents);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const scrollNewsToSelector = (selector) => {
    const container = newsListRef.current;
    if (!container) return;
    const target = container.querySelector(selector);
    if (!target) return;

    isProgrammaticScrollRef.current = true;
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }

    container.scrollTo({
      top: target.offsetTop,
      behavior: 'smooth',
    });

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 500);
  };

  const handleNewsScroll = () => {
    if (isProgrammaticScrollRef.current) return;
    const container = newsListRef.current;
    if (!container) return;

    const scrollTop = container.scrollTop;
    const items = container.querySelectorAll('.news-item');
    for (const item of items) {
      if (item.offsetTop + item.offsetHeight > scrollTop + 12) {
        const dateStr = item.getAttribute('data-date');
        if (!dateStr) break;
        const [evYear, evMonth] = dateStr.split('-').map(Number);
        if (evYear !== year || evMonth - 1 !== month) {
          setCurrentDate(new Date(evYear, evMonth - 1, 1));
        }
        break;
      }
    }
  };

  const changeMonth = (nextDate) => {
    setCurrentDate(nextDate);
    const nextMonthPrefix = `${nextDate.getFullYear()}-${String(nextDate.getMonth() + 1).padStart(2, '0')}`;
    scrollNewsToSelector(`[data-date^="${nextMonthPrefix}"]`);
  };

  const handlePrevMonth = () => {
    changeMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    changeMonth(new Date(year, month + 1, 1));
  };

  const handleDayClick = (dateISO) => {
    setSelectedDateISO(dateISO);
    if (eventDates.has(dateISO)) {
      scrollNewsToSelector(`[data-date="${dateISO}"]`);
    }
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
            <ul
              ref={newsListRef}
              className="news-list"
              onScroll={handleNewsScroll}
            >
              {events.map((item) => {
                const isHighlighted = selectedDateISO === item.date;
                return (
                  <li
                    key={`${item.date}-${item.title}`}
                    data-date={item.date}
                    className={`news-item${isHighlighted ? ' news-item-highlighted' : ''}`}
                  >
                    <div className="news-item-left">
                      <div className="news-date-badge">
                        <span className="news-date-day">{item.day}</span>
                        <span className="news-date-month">{item.month}</span>
                      </div>
                      <span className="news-item-title">{item.title}</span>
                    </div>
                  </li>
                );
              })}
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
                  const dateISO =
                    day !== null
                      ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                      : null;
                  const hasEvent = dateISO !== null && eventDates.has(dateISO);
                  const isSelected = dateISO !== null && selectedDateISO === dateISO;

                  return (
                    <div key={idx} className="calendar-day-cell">
                      {day !== null && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDayClick(dateISO)}
                            className={`calendar-day-btn${isWeekend ? ' calendar-day-btn-weekend' : ''}${isSelected ? ' calendar-day-btn-active' : ''}`}
                            aria-label={`${MONTHS[month]} ${day}, ${year}${hasEvent ? ' (has events)' : ''}`}
                          >
                            {day}
                          </button>
                          {hasEvent && <span className="calendar-event-dot" aria-hidden="true" />}
                        </>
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
