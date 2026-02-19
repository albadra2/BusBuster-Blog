import React from 'react';
import transition from '../components/transition';

const NovemberWeek2 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-green-600 font-semibold uppercase tracking-widest mb-2">November · Week 2</p>
          <h1 className="text-4xl font-bold mb-4">
            Stop Selection & Info Card UI (November 8–14)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          This week focused on making the map interactive. A tap listener was added to the Mapbox map so that tapping near a stop marker selects that stop and opens a bottom sheet. The stop's name and a four-digit stop number are displayed in the header of the sheet.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          The bottom sheet was built using Jetpack Compose's <strong>Material 3 ModalBottomSheet</strong> component. It displays a list of upcoming arrivals, each showing the bus route number, the destination (headsign), the estimated arrival time, and a delay indicator. A dismiss button closes the sheet and deselects the stop.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          We also implemented a <strong>search bar</strong> that filters stops by name. Typing in the search bar shows a scrollable list of matching stops; tapping one flies the map camera to that stop and opens its info card. The search uses a debounced coroutine so the filter only runs after the user stops typing.
        </p>
        <p className="leading-relaxed text-gray-700">
          A "Locate Me" floating action button was added in the bottom-right corner to centre the map on the user's GPS location, with runtime permission handling.
        </p>
      </article>
    </div>
  );
};

export default transition(NovemberWeek2);
