import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function CreateListing() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState(1000);
  const [description, setDescription] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/listings", {
        title,
        location,
        price,
        description,
        images: [],
      });
      alert("Listing created");
      nav("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating listing");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Create Listing</h2>
      <form onSubmit={submit} className="space-y-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full p-2 border rounded"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="w-full p-2 border rounded"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price per night"
          type="number"
          className="w-full p-2 border rounded"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full p-2 border rounded"
        ></textarea>
        <button type="submit" className="btn w-full bg-rose-600 text-white">
          Create
        </button>
      </form>
    </div>
  );
}
