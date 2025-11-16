import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import dayjs from "dayjs";

export default function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  useEffect(() => {
    API.get(`/listings/${id}`)
      .then((r) => setListing(r.data))
      .catch(console.error);
  }, [id]);

  const handleBooking = async () => {
    try {
      if (!start || !end) return alert("Select start and end date");
      const s = new Date(start);
      const e = new Date(end);
      const nights = Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)));
      const totalPrice = (listing.price || 0) * nights;
      await API.post("/bookings", {
        listing: id,
        startDate: s,
        endDate: e,
        totalPrice,
      });
      alert("Booking created (payment not implemented in demo).");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Booking error");
    }
  };

  if (!listing) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="mb-4">
          <h1 className="text-2xl font-bold">{listing.title}</h1>
          <p className="text-slate-500">{listing.location}</p>
        </div>
        <div className="space-y-4">
          <p>{listing.description}</p>
        </div>
      </div>

      <aside className="bg-white rounded-lg p-4 shadow-sm">
        <div className="text-lg font-semibold mb-2">₹{listing.price}/night</div>

        <label className="block text-sm text-slate-600">Start</label>
        <input
          type="date"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />

        <label className="block text-sm text-slate-600">End</label>
        <input
          type="date"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />

        <button
          onClick={handleBooking}
          className="btn w-full bg-rose-600 text-white"
        >
          Book now
        </button>
      </aside>
    </div>
  );
}
