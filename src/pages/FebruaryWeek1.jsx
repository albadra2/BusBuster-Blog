import React from 'react';
import transition from '../components/transition';

const FebruaryWeek1 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-red-500 font-semibold uppercase tracking-widest mb-2">February · Week 1</p>
          <h1 className="text-4xl font-bold mb-4">
            Favourites Feature (February 1–7)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          Week 1 of February introduced the <strong>Favourites</strong> system — one of the most user-requested features for any transit app. Regular commuters always use the same handful of stops, so being able to save them for instant access without searching or panning the map each time was a clear improvement.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          A star floating action button was added in the <strong>bottom-left corner</strong> of the map screen, mirroring the existing "Locate Me" FAB in the bottom-right. Both FABs animate out of view when a stop info card is open. Tapping the star FAB opens a <strong>Favourites Sheet</strong> — a modal bottom sheet listing all saved stops.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          To add a stop to favourites, a star icon button was added to the stop info card header, next to the Report and Dismiss buttons. When the stop is favourited the icon fills gold; when unfavourited it shows as an outline. Tapping a stop in the Favourites Sheet navigates the map to that stop and opens its info card automatically.
        </p>
        <p className="leading-relaxed text-gray-700">
          Favourites are persisted using Android <strong>SharedPreferences</strong>, storing the set of favourite stop IDs as a <code className="bg-gray-100 px-1 rounded">Set&lt;String&gt;</code>. They survive app restarts and are only lost on a full app data clear or uninstall — no user account required.
        </p>
      </article>
    </div>
  );
};

export default transition(FebruaryWeek1);
