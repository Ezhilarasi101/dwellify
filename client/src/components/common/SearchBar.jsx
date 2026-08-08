import { useState } from "react";
import { MapPin, Search } from "lucide-react";

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [listingType, setListingType] = useState("Buy");

  const handleSubmit = (event) => {
    event.preventDefault();

    const searchData = {
      search: search.trim(),
      location: location.trim(),
      listingType,
    };

    if (onSearch) {
      onSearch(searchData);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/5"
    >
      <div className="flex flex-col gap-2 lg:flex-row">

        {/* Buy / Rent */}
        <div className="flex rounded-xl bg-slate-100 p-1">
          {["Buy", "Rent"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setListingType(type)}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                listingType === type
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Property Search */}
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-transparent px-4 transition focus-within:border-slate-200 focus-within:bg-slate-50">
          <Search
            size={20}
            className="shrink-0 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search apartments, villas, plots..."
            className="w-full bg-transparent py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Location */}
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-transparent px-4 transition focus-within:border-slate-200 focus-within:bg-slate-50">
          <MapPin
            size={20}
            className="shrink-0 text-slate-400"
          />

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Location"
            className="w-full bg-transparent py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <Search size={17} />
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;