import React from 'react';
import transition from '../components/transition';

const NovemberWeek3 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-green-600 font-semibold uppercase tracking-widest mb-2">November · Week 3</p>
          <h1 className="text-4xl font-bold mb-4">
            GTFS Real-Time Integration (November 15–21)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          Week 3 was the most technically demanding so far. We connected the app to the NTA GTFS Realtime feed, which publishes live trip update data every 30 seconds. The feed contains predicted arrival and departure times for every active trip, expressed as an epoch timestamp.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          Rather than parsing the raw GTFS Realtime protobuf directly on the Android device, we built a lightweight <strong>backend proxy server</strong>. The server polls the NTA feed, processes the data, and exposes a simple JSON REST API. The Android app calls our backend's <code className="bg-gray-100 px-1 rounded">/arrivals/:stopId</code> endpoint to get predictions for a specific stop.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The <code className="bg-gray-100 px-1 rounded">GtfsRtClient</code> Kotlin object handles these HTTP calls using <strong>OkHttp</strong>. Arrivals are parsed from the JSON response and modelled as <code className="bg-gray-100 px-1 rounded">StopPrediction</code> data classes. The arrivals loop in the ViewModel polls the endpoint every 30 seconds while a stop is selected.
        </p>
        <p className="leading-relaxed text-gray-700">
          Live arrival times were now displaying correctly in the stop info card, updating automatically in the background.
        </p>
      </article>
    </div>
  );
};

export default transition(NovemberWeek3);
