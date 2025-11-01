"use client";

import React, { useState } from "react";
import { Search, X } from "lucide-react";

const trendingProducts = [
  "NEUROBION FORTE TAB",
  "SHELCAL 500MG TABLET",
  "ZINCOVIT TABLET",
  "LIMCEE CHEWABLE TABLETS 500 mg",
  "BD ULTRA FINE III PEN NEEDLE NANO 32GX4MM",
  "EVION 400MG CAPSULES",
  "UPRISE D3 60K CAPSULE",
  "FOLVITE 5MG TABLET",
  "CETAPHIL GENTLE SKIN CLEANSER 125ML",
  "BECOSULES CAPSULE",
];

const SearchBar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const handleSearch = () => {
    if (query.trim() !== "") {
      setHistory([query, ...history.slice(0, 4)]); // keep last 5 searches
      setQuery("");
      setOpen(false);
    }
  };

  return (
    <>
      {/* Search Bar (Compact) */}
      <div
        className="relative w-full max-w-3xl mx-auto cursor-pointer"
        onClick={() => setOpen(true)}
      >
        <input
          type="text"
          placeholder="Search for... Compositions"
          className="w-full px-5 py-3 rounded-full shadow-lg border border-gray-300 focus:outline-none cursor-pointer"
          readOnly
        />
        <Search className="absolute right-4 top-3 w-6 h-6 text-gray-500" />
      </div>

      {/* Fullscreen Overlay */}
      {open && (
        <div className="fixed inset-0 bg-white z-50 p-6 overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-6 text-gray-600 hover:text-black"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Expanded Search Input */}
          <div className="flex items-center mt-20 border-2 border-blue-400 rounded-full px-5 py-3 mb-6 shadow-md max-w-3xl mx-auto">
            <input
              type="text"
              placeholder="Search for... Compositions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 outline-none text-lg"
            />
            <button
              onClick={handleSearch}
              className="bg-red-500 hover:bg-red-600 text-white rounded-full p-3 ml-2"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Recent Search History */}
          {history.length > 0 && (
            <div className="mb-8">
              <h2 className="font-semibold text-lg mb-3">Recent Search History</h2>
              <ul className="space-y-2">
                {history.map((item, idx) => (
                  <li key={idx} className="text-blue-600 cursor-pointer hover:underline">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Trending Products */}
         <div className="mt-10">
  <h2 className="font-bold text-3xl mb-6 text-center text-gray-800">
    ⭐ Trending Products
  </h2>
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
    {trendingProducts.map((product, idx) => (
      <li
        key={idx}
        className="bg-white shadow-md rounded-lg p-4 text-center text-lg font-medium text-blue-700 hover:bg-blue-50 hover:shadow-lg cursor-pointer transition"
      >
        {product}
      </li>
    ))}
  </ul>
</div>

        </div>
      )}
    </>
  );
};

export default SearchBar;
