import React from 'react';
import transition from '../components/transition';

const FebruaryWeek3 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-red-500 font-semibold uppercase tracking-widest mb-2">February · Week 3</p>
          <h1 className="text-4xl font-bold mb-4">
            UI Refinements & Code Quality (February 15–21)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          This week was focused on small but meaningful UI improvements that make the app feel more polished, along with a code quality pass across the main files.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The stop name text in the info card header was reduced from <strong>titleLarge</strong> to <strong>titleMedium</strong> in Material 3 typography. Long stop names such as "Stocking Avenue" were wrapping onto a second line at the larger size, pushing other header elements out of alignment. The smaller size keeps the name on a single line in all tested cases while remaining clearly readable.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          A codebase-wide scan for emoji characters revealed two instances in <code className="bg-gray-100 px-1 rounded">MainActivity.kt</code>: a Unicode warning triangle in the no-show warning text, and a star character (U+2605) in the Favourites sheet empty-state hint. These were noted for potential replacement with proper Material Icons to maintain visual consistency.
        </p>
        <p className="leading-relaxed text-gray-700">
          A review of all inline code comments was also conducted, ensuring every section of the ViewModel and the main activity had clear, accurate comments documenting the purpose of each state group and method section. The Mapbox token security model was reviewed — the correct approach is to restrict the public token by bundle ID in the Mapbox dashboard, rather than attempting to move it server-side (which is not supported by the Maps SDK).
        </p>
      </article>
    </div>
  );
};

export default transition(FebruaryWeek3);
