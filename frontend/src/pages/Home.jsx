import React, { useEffect, useState } from 'react';
import EventCard from '../components/EventCard';
import API from '../api';

export default function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get('/events');
        setEvents(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvents();
  }, []);

  const handleEventDeleted = (id) => {
    setEvents(events.filter((e) => e._id !== id));
  };

  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.startTime) > now);
  const active = events.filter(
    (e) => new Date(e.startTime) <= now && new Date(e.endTime) >= now
  );
  const past = events.filter((e) => new Date(e.endTime) < now);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '24px' }}>Online Voting System</h1>

      {upcoming.length > 0 && (
        <>
          <h2 style={{ marginBottom: '12px' }}>Upcoming Events</h2>
          {upcoming.map((e) => (
            <EventCard key={e._id} event={e} onDeleted={handleEventDeleted} />
          ))}
        </>
      )}

      {active.length > 0 && (
        <>
          <h2 style={{ marginBottom: '12px', marginTop: '24px' }}>Active Events</h2>
          {active.map((e) => (
            <EventCard key={e._id} event={e} onDeleted={handleEventDeleted} />
          ))}
        </>
      )}

      {past.length > 0 && (
        <>
          <h2 style={{ marginBottom: '12px', marginTop: '24px' }}>Past Events</h2>
          {past.map((e) => (
            <EventCard key={e._id} event={e} onDeleted={handleEventDeleted} />
          ))}
        </>
      )}

      {events.length === 0 && <p>No events available.</p>}
    </div>
  );
}
