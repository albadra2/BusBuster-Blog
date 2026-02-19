import React from 'react';
import transition from '../components/transition';

const FebruaryWeek2 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-red-500 font-semibold uppercase tracking-widest mb-2">February · Week 2</p>
          <h1 className="text-4xl font-bold mb-4">
            Dead Code Audit & Cleanup (February 8–14)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          As the project matured, it had accumulated a number of files and methods that were no longer in use — remnants of earlier approaches that were superseded by better solutions. This week was dedicated to a thorough dead code audit to reduce build times, lower the cognitive load for reading the codebase, and eliminate potential sources of confusion.
        </p>
        <p className="leading-relaxed text="gray-700 mb-4">
          Four Kotlin files were identified as entirely unused and deleted:
        </p>
        <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1 ml-2">
          <li><code className="bg-gray-100 px-1 rounded">TfiApiService.kt</code> — an old Retrofit REST interface replaced by the custom GtfsRtClient</li>
          <li><code className="bg-gray-100 px-1 rounded">RetrofitInstance.kt</code> — the companion Retrofit setup object</li>
          <li><code className="bg-gray-100 px-1 rounded">BusStopClusterItem.kt</code> — a leftover from an early attempt to use Google Maps clustering</li>
          <li><code className="bg-gray-100 px-1 rounded">GtfsDb.kt</code> — an old SQLite Room database approach replaced by the ZIP asset reader</li>
        </ul>
        <p className="leading-relaxed text-gray-700 mb-4">
          Dead methods inside live files were also removed. <code className="bg-gray-100 px-1 rounded">GtfsStaticRepository</code> had six public methods that were never called, plus private helper methods that only served them. <code className="bg-gray-100 px-1 rounded">GtfsRtClient</code> had three dead fetch methods for raw protobuf data. Removing these reduced <code className="bg-gray-100 px-1 rounded">GtfsStaticRepository</code> from ~640 lines to ~310 lines.
        </p>
        <p className="leading-relaxed text-gray-700">
          The Google Maps API key that had been left in <code className="bg-gray-100 px-1 rounded">AndroidManifest.xml</code> since an early prototype was also removed and revoked from the Google Cloud Console.
        </p>
      </article>
    </div>
  );
};

export default transition(FebruaryWeek2);
