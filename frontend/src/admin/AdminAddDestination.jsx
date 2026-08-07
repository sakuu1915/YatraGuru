import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaMapMarkerAlt,
  FaSave,
} from "react-icons/fa";

export default function AdminAddDestination() {
  const [form, setForm] = useState({
    name: "",
    image: "",
    description: "",
  });

  const [destinations, setDestinations] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(false);

  /* =========================
     FETCH DESTINATIONS
  ========================== */

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/destinations`);

      console.log(res.data);

      /* HANDLE ALL CASES */

      if (Array.isArray(res.data)) {
        setDestinations(res.data);
      } else if (Array.isArray(res.data.destinations)) {
        setDestinations(res.data.destinations);
      } else {
        setDestinations([]);
      }
    } catch (err) {
      console.log(err);

      setDestinations([]);
    }
  };

  /* =========================
     ADD / UPDATE DESTINATION
  ========================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (editingId) {
        /* UPDATE */

        await axios.put(
          `${import.meta.env.VITE_API_URL}/api/destinations/${editingId}`,
          form,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        alert("Destination updated!");
      } else {
        /* ADD */

        await axios.post(`${import.meta.env.VITE_API_URL}/api/destinations`, form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Destination added!");
      }

      setForm({
        name: "",
        image: "",
        description: "",
      });

      setEditingId(null);

      fetchDestinations();
    } catch (err) {
      console.log(err);
      alert("Error saving destination");
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     DELETE DESTINATION
  ========================== */

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "⚠️ Are you sure you want to delete this destination? This action cannot be undone.",
    );

    if (!confirmDelete) return; // cancel delete

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`${import.meta.env.VITE_API_URL}/api/destinations/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Destination deleted!");

      fetchDestinations();
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  /* =========================
     EDIT DESTINATION
  ========================== */

  const handleEdit = (destination) => {
    setEditingId(destination._id);

    setForm({
      name: destination.name,
      image: destination.image,
      description: destination.description || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setForm({
      name: "",
      image: "",
      description: "",
    });
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50 py-10 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* FORM */}

        <div className="bg-white rounded-[35px] shadow-2xl p-6 sm:p-8 border border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                {editingId ? "Edit Destination" : "Add Destination"}
              </h2>

              <p className="text-slate-500 text-sm mt-1">
                Manage your travel locations
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-6">
            {/* NAME */}

            <div>
              <label className="block mb-3 font-semibold text-slate-700">
                Destination Name
              </label>

              <input
                type="text"
                placeholder="Enter destination name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none p-4 rounded-2xl transition"
                required
              />
            </div>

            {/* IMAGE */}

            <div>
              <label className="block mb-3 font-semibold text-slate-700">
                Image URL
              </label>

              <input
                type="text"
                placeholder="Enter image URL"
                value={form.image}
                onChange={(e) =>
                  setForm({
                    ...form,
                    image: e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none p-4 rounded-2xl transition"
                required
              />
            </div>

            {/* DESCRIPTION */}

            <div className="lg:col-span-2">
              <label className="block mb-3 font-semibold text-slate-700">
                Description
              </label>

              <textarea
                rows="5"
                placeholder="Enter destination description"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,
                    description: e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none p-4 rounded-2xl transition resize-none"
              />
            </div>

            {/* BUTTON */}

            <div className="lg:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center gap-3"
              >
                {editingId ? (
                  <>
                    <FaSave />
                    Update Destination
                  </>
                ) : (
                  <>
                    <FaPlus />
                    Add Destination
                  </>
                )}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* DESTINATIONS */}

        <div className="mt-14">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-800">
              Added Destinations
            </h2>

            <div className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-semibold">
              {destinations.length} Places
            </div>
          </div>

          {/* GRID */}

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <div
                key={destination._id}
                className="bg-white rounded-[35px] overflow-hidden shadow-2xl border border-slate-100 hover:-translate-y-2 transition-all duration-300"
              >
                {/* IMAGE */}

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                  <h3 className="absolute bottom-5 left-5 text-white text-2xl font-bold">
                    {destination.name}
                  </h3>
                </div>

                {/* CONTENT */}

                <div className="p-6">
                  <p className="text-slate-600 leading-7 line-clamp-3">
                    {destination.description}
                  </p>

                  {/* BUTTONS */}

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => handleEdit(destination)}
                      className="flex-1 bg-yellow-100 text-yellow-700 py-3 rounded-2xl font-semibold hover:bg-yellow-200 transition flex items-center justify-center gap-2"
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(destination._id)}
                      className="flex-1 bg-red-100 text-red-700 py-3 rounded-2xl font-semibold hover:bg-red-200 transition flex items-center justify-center gap-2"
                    >
                      <FaTrash />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
