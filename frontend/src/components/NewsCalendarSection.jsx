import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import AnimatedList from './AnimatedList';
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
  const [listHeight, setListHeight] = useState(365);

  const eventDates = useMemo(() => new Set(events.map((ev) => ev.date)), [events]);
  const newsItems = useMemo(
    () => events.map((item) => ({ ...item, id: `${item.date}-${item.title}` })),
    [events],
  );

  const newsCardRef = useRef(null);
  const newsListRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);
  const viewRef = useRef({ year: currentDate.getFullYear(), month: currentDate.getMonth() });
  viewRef.current = { year: currentDate.getFullYear(), month: currentDate.getMonth() };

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

  const getNewsViewport = () => {
    if (newsListRef.current) return newsListRef.current;
    const viewport = newsCardRef.current?.querySelector('.animated-list__viewport') ?? null;
    newsListRef.current = viewport;
    return viewport;
  };

  const snapNewsScroll = () => {
    const container = getNewsViewport();
    if (!container || isProgrammaticScrollRef.current) return;
    const track = container.querySelector('.animated-list__track');
    const items = track ? [...track.querySelectorAll('.animated-list__item')] : [];
    if (!track || items.length === 0) return;

    const padTop = parseFloat(getComputedStyle(container).paddingTop) || 0;
    const current = container.scrollTop;
    let nearest = 0;
    let nearestDist = Infinity;
    for (const item of items) {
      const top = Math.max(0, track.offsetTop + item.offsetTop - padTop);
      const dist = Math.abs(top - current);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = top;
      }
    }
    if (nearestDist > 1) {
      isProgrammaticScrollRef.current = true;
      container.scrollTo({ top: nearest, behavior: 'auto' });
      isProgrammaticScrollRef.current = false;
    }
  };

  const scrollNewsToSelector = (selector) => {
    const container = getNewsViewport();
    if (!container) return;
    const target = container.querySelector(selector);
    if (!target) return;
    const row = target.closest('.animated-list__item') || target;
    const track = row.parentElement;

    const padTop = parseFloat(getComputedStyle(container).paddingTop) || 0;
    const top = Math.max(0, (track?.offsetTop || 0) + row.offsetTop - padTop);

    isProgrammaticScrollRef.current = true;
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }

    const finishProgrammaticScroll = () => {
      container.removeEventListener('scrollend', finishProgrammaticScroll);
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
      isProgrammaticScrollRef.current = false;
    };

    container.addEventListener('scrollend', finishProgrammaticScroll);
    container.scrollTo({ top, behavior: 'auto' });
    scrollTimerRef.current = setTimeout(finishProgrammaticScroll, 400);

    if (Math.abs(container.scrollTop - top) < 1) {
      finishProgrammaticScroll();
    }
  };

  useLayoutEffect(() => {
    const card = newsCardRef.current;
    if (!card) return undefined;

    const fitWholeRows = () => {
      const viewport = card.querySelector('.animated-list__viewport');
      const track = card.querySelector('.animated-list__track');
      const items = track ? [...track.querySelectorAll('.animated-list__item')] : [];
      if (!viewport || !track || items.length === 0) return;

      const viewportStyle = getComputedStyle(viewport);
      const padBottom = parseFloat(viewportStyle.paddingBottom) || 0;
      const cardStyle = getComputedStyle(card);
      const inner = card.clientHeight - parseFloat(cardStyle.paddingTop) - parseFloat(cardStyle.paddingBottom);
      const stacked = window.innerWidth < 768;
      const limit = stacked ? 366 : Math.max(inner, 280);

      let fitted = 1;
      for (let i = 0; i < items.length; i += 1) {
        const next = items[i + 1];
        const end = next
          ? track.offsetTop + next.offsetTop
          : track.offsetTop + items[i].offsetTop + items[i].offsetHeight + padBottom;
        if (end <= limit + 0.5) fitted = i + 1;
        else break;
      }

      const next = items[fitted];
      const last = items[fitted - 1];
      const height = next
        ? Math.floor(track.offsetTop + next.offsetTop)
        : Math.ceil(track.offsetTop + last.offsetTop + last.offsetHeight + padBottom);
      setListHeight((prev) => (prev === height ? prev : height));
    };

    fitWholeRows();
    const observer = new ResizeObserver(fitWholeRows);
    observer.observe(card);
    const track = card.querySelector('.animated-list__track');
    if (track) observer.observe(track);
    window.addEventListener('resize', fitWholeRows);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fitWholeRows);
    };
  }, [events]);

  useEffect(() => {
    const viewport = getNewsViewport();
    if (!viewport) return undefined;

    const handleNewsScroll = () => {
      if (isProgrammaticScrollRef.current) return;
      const scrollTop = viewport.scrollTop;
      const items = viewport.querySelectorAll('.animated-list__item');
      const track = viewport.querySelector('.animated-list__track');
      const trackOffset = track?.offsetTop || 0;
      const { year: viewYear, month: viewMonth } = viewRef.current;

      for (const item of items) {
        if (trackOffset + item.offsetTop + item.offsetHeight > scrollTop + 12) {
          const dateStr = item.querySelector('[data-date]')?.getAttribute('data-date');
          if (!dateStr) break;
          const [evYear, evMonth] = dateStr.split('-').map(Number);
          if (evYear !== viewYear || evMonth - 1 !== viewMonth) {
            setCurrentDate(new Date(evYear, evMonth - 1, 1));
          }
          break;
        }
      }
    };

    viewport.addEventListener('scroll', handleNewsScroll, { passive: true });
    viewport.addEventListener('scrollend', snapNewsScroll);
    return () => {
      viewport.removeEventListener('scroll', handleNewsScroll);
      viewport.removeEventListener('scrollend', snapNewsScroll);
    };
  }, []);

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
  // Always reserve six week rows so changing months does not resize the section.
  while (calendarCells.length < 42) {
    calendarCells.push(null);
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

          <div className="news-card" ref={newsCardRef}>
            <AnimatedList
              className="news-animated-list"
              items={newsItems}
              animation="pop"
              theme="light"
              frame={false}
              displayScrollbar={false}
              showGradients={false}
              gap={2}
              radius={10}
              width="100%"
              maxHeight={listHeight}
              accentColor="#890315"
              selectOnHover={false}
              enableArrowNavigation={false}
              onItemSelect={(item) => setSelectedDateISO(item.date)}
              renderItem={(item) => {
                const isHighlighted = selectedDateISO === item.date;
                return (
                  <div
                    data-date={item.date}
                    className={`news-item-left${isHighlighted ? ' news-item-highlighted' : ''}`}
                  >
                    <div className="news-date-badge">
                      <span className="news-date-day">{item.day}</span>
                      <span className="news-date-month">{item.month}</span>
                    </div>
                    <span className="news-item-title">{item.title}</span>
                  </div>
                );
              }}
            />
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
