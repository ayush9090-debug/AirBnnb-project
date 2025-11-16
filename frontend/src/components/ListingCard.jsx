import React from "react";
import { Link } from "react-router-dom";

export default function ListingCard({ listing }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="h-40 bg-slate-200 flex items-center justify-center">
        {listing.images && listing.images[0] ? (
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-40 object-cover"
          />
        ) : (
          <div className="text-slate-400">No image</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">{listing.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{listing.location}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-rose-600 font-semibold">
            ₹{listing.price}/night
          </div>
          <Link
            to={`/listings/${listing._id}`}
            className="btn bg-rose-500 text-white"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
