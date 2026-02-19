import React from 'react';
import transition from '../components/transition';

const JanuaryWeek1 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-yellow-600 font-semibold uppercase tracking-widest mb-2">January · Week 1</p>
          <h1 className="text-4xl font-bold mb-4">
            Backend API & GTFS Schedule Parsing (January 1–7)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          January began with a major backend push. The server was extended with a <code className="bg-gray-100 px-1 rounded">/stoptimes/:stopId</code> endpoint that queries a pre-indexed copy of the GTFS <code className="bg-gray-100 px-1 rounded">stop_times.txt</code> file and returns all scheduled arrival rows for a given stop as JSON. Each row contains the trip ID, arrival time (in GTFS HH:MM:SS format, which can exceed 23:59:59 for post-midnight trips), and the stop sequence number.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          On the Android side, <code className="bg-gray-100 px-1 rounded">GtfsStaticRepository</code> was updated with a <code className="bg-gray-100 px-1 rounded">getScheduledEpochsForStop()</code> method. This fetches the stop_times rows from the backend, converts each GTFS arrival string to a Unix epoch (accounting for overnight trips where hours can be 24, 25, etc.), and caches the results per stop in a <code className="bg-gray-100 px-1 rounded">ConcurrentHashMap</code>.
        </p>
        <p className="leading-relaxed text-gray-700">
          Scheduled times became the fallback for trips visible in GTFS Realtime — the scheduled epoch is the base value from which the realtime delay is added to compute the predicted arrival. This combination of static schedule + realtime delay is how most professional transit apps compute live ETAs.
        </p>
      </article>
    </div>
  );
};

export default transition(JanuaryWeek1);
