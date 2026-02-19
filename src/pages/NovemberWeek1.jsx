import React from 'react';
import transition from '../components/transition';

const NovemberWeek1 = () => {
  return (
    <div className="relative">
      <article className="bg-white text-black font-oxanium p-8 max-w-4xl mx-auto py-20">
        <header className="mb-8">
          <p className="text-sm text-green-600 font-semibold uppercase tracking-widest mb-2">November · Week 1</p>
          <h1 className="text-4xl font-bold mb-4">
            Mapbox Integration & Bus Stop Map (November 1–7)
          </h1>
        </header>
        <p className="leading-relaxed text-gray-700 mb-4">
          The first development milestone this week was loading all Dublin Bus stops onto the map. The NTA provides a full list of stops in a JSON format. We downloaded this dataset, cleaned it, and bundled it as a <code className="bg-gray-100 px-1 rounded">stops.json</code> asset inside the Android app. The file contains each stop's unique ID, name, latitude, and longitude.
        </p>
        <p className="leading-relaxed text-gray-700 mb-4">
          On the Mapbox side, we used the <strong>GeoJSON source</strong> approach — converting all stops into a GeoJSON FeatureCollection and adding it to the map as a circle layer. This is significantly more performant than adding individual annotations per stop, as Mapbox handles the rendering entirely on the GPU.
        </p>
        <p className="leading-relaxed text-gray-700">
          A ViewModel (<code className="bg-gray-100 px-1 rounded">BusBusterViewModel</code>) was created to hold app state using Jetpack Compose's <code className="bg-gray-100 px-1 rounded">mutableStateOf</code>. The stop list is loaded asynchronously on startup and observed by the composable map screen. By the end of the week, several hundred bus stop markers were rendering correctly on the live Mapbox map.
        </p>
      </article>
    </div>
  );
};

export default transition(NovemberWeek1);
