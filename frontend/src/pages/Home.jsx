import React, { useEffect, useState } from "react";
import API from "../api";
import ListingCard from "../components/ListingCard";

export default function Home() {
  const [listings, setListings] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const res = await API.get("/listings");
      setListings(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Could not load listings");
    }
  }

  const filtered = listings.filter(
    (l) =>
      l.title.toLowerCase().includes(q.toLowerCase()) ||
      (l.location || "").toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title or location..."
          className="w-full p-3 rounded border"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((l) => (
          <ListingCard key={l._id} listing={l} />
        ))}
      </div>
    </div>
  );
}
