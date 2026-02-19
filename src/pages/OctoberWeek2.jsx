import React from 'react';
import transition from '../components/transition';

const OctoberWeek2 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-blue-600 font-semibold uppercase tracking-widest mb-2">October · Week 2</p>
          <h1 className="text-4xl font-bold mb-4">
            Project Concept & Supervisor Meeting (October 8–14)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          This week we committed to the BusBuster concept and arranged a meeting with our project supervisor to discuss feasibility and scope. The supervisor was supportive of the idea and encouraged us to keep the scope focused — a map-based Android app showing real-time arrivals and allowing users to report bus behaviour such as no-shows.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          We spent significant time researching the GTFS standard. GTFS comes in two flavours: <strong>GTFS Static</strong> (timetable data — routes, trips, stop times, calendar) and <strong>GTFS Realtime</strong> (live vehicle positions, trip updates, and service alerts). The NTA provides both for Dublin Bus. We downloaded a copy of the static feed and explored its structure using a spreadsheet tool.
        </p>
        <p className="leading-relaxed text-gray-700">
          We also evaluated map SDKs. Google Maps was considered but carries per-request pricing at scale. <strong>Mapbox</strong> offered a generous free tier, full offline support, and excellent Android SDK documentation, making it the clear choice. By the end of the week we had a clear technology direction and a preliminary list of app features.
        </p>
      </article>
    </div>
  );
};

export default transition(OctoberWeek2);
