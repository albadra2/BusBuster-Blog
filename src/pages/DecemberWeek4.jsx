import React from 'react';
import transition from '../components/transition';

const DecemberWeek4 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-purple-600 font-semibold uppercase tracking-widest mb-2">December · Week 4</p>
          <h1 className="text-3xl font-bold mb-4">
            Year-End Wrap-Up (December 22–31)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          December was dominated by end-of-semester assignments and exam preparation, leaving limited time for active development. The core app was in a functional state — the map loaded stops, tapping a stop fetched live arrivals, and the info card displayed route and headsign data.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          During the quieter holiday period, some exploratory work was done on the backend side. We investigated different approaches for serving GTFS static <code className="bg-gray-100 px-1 rounded">stop_times.txt</code> data — the largest file in the GTFS feed at several hundred megabytes. Bundling it entirely inside the app as a SQLite database was considered, but the file size impact ruled it out. Serving it through the backend API on demand became the preferred approach.
        </p>
        <p className="leading-relaxed text-gray-700">
          The plan heading into January was clear: build out the backend's <code className="bg-gray-100 px-1 rounded">/stoptimes/:stopId</code> endpoint, integrate Firebase for the reporting system, and add scheduled arrival predictions for stops not yet active in the realtime feed.
        </p>
      </article>
    </div>
  );
};

export default transition(DecemberWeek4);
