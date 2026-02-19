import React from 'react';
import transition from '../components/transition';

const NovemberWeek4 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-green-600 font-semibold uppercase tracking-widest mb-2">November · Week 4</p>
          <h1 className="text-4xl font-bold mb-4">
            Functional Spec & Route Display (November 22–30)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The Functional Specifications document was written this week, covering system architecture, user stories, use cases, and UI mockups. The document formalised decisions already made — MVVM architecture, anonymous reporting, the role of GTFS static and realtime data, and the backend proxy design.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          On the code side, we introduced <code className="bg-gray-100 px-1 rounded">GtfsStaticRepository</code> — a Kotlin object responsible for loading the GTFS static dataset (bundled as a ZIP asset). It parses <code className="bg-gray-100 px-1 rounded">trips.txt</code>, <code className="bg-gray-100 px-1 rounded">routes.txt</code>, <code className="bg-gray-100 px-1 rounded">calendar.txt</code>, and <code className="bg-gray-100 px-1 rounded">calendar_dates.txt</code> to build in-memory maps for trip-to-route and trip-to-headsign lookups.
        </p>
        <p className="leading-relaxed text-gray-700">
          Each arrival row in the stop info card now shows the <strong>route short name</strong> (e.g. "15", "46A") and the <strong>headsign</strong> (destination, e.g. "Clongriffin"). This made the arrivals list far more useful than raw trip IDs. The static repository uses string interning pools to avoid allocating millions of duplicate String objects for the ~237,000 trip records in the GTFS feed.
        </p>
      </article>
    </div>
  );
};

export default transition(NovemberWeek4);
