import { useEffect, useState } from "react";
import axiosSecure from "../api/axiosSecure";
import { Link } from "react-router";
import { BsCalendarDate } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { IoPeopleOutline } from "react-icons/io5";

const ManageEvents = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosSecure
      .get("/api/events/my-events")
      .then((res) => {
        setMyEvents(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch events:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // --- CALCULATIONS ---
  const totalEvents = myEvents.length;
  const activeEvents = myEvents.filter(
    (event) => new Date(event.eventDate) > new Date()
  ).length;

  // New calculation for total participants
  const totalParticipants = myEvents.reduce(
    (acc, event) => acc + (event.participants?.length || 0),
    0
  );

  return (
    <div className="bg-base-200 min-h-screen p-4 sm:p-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Manage Events</h1>
            <p className="text-gray-500 mt-1">
              Create, edit, and manage your events
            </p>
          </div>
          <Link
            to="/create-event"
            className="btn  bg-gradient-to-r from-[#22c55e] to-[#3B82F6] mt-4 sm:mt-0"
          >
            + Create New Event
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-base-100 p-6 shadow">
            <h2 className="text-3xl font-bold text-secondary">{totalEvents}</h2>
            <p className="text-gray-500">Total Events Created</p>
          </div>
          {/* Updated Participants Card */}
          <div className="card bg-base-100 p-6 shadow">
            <h2 className="text-3xl font-bold text-info">
              {totalParticipants}
            </h2>
            <p className="text-gray-500">Total Participants</p>
          </div>
          <div className="card bg-base-100 p-6 shadow">
            <h2 className="text-3xl font-bold text-success">{activeEvents}</h2>
            <p className="text-gray-500">Active Events</p>
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {myEvents.length > 0 ? (
            myEvents.map((event) => (
              <div
                key={event._id}
                className="card lg:card-side bg-base-100 shadow-md"
              >
                <figure className="w-full lg:w-1/4">
                  <img
                    src={event.thumbnail}
                    alt={event.title}
                    className="w-full h-48 lg:h-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="card-title text-xl mb-2">{event.title}</h2>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <span className="badge  bg-gradient-to-r from-[#22c55e] to-[#3B82F6]">
                          {event.eventType}
                        </span>
                        <span
                          className={`badge ${
                            new Date(event.eventDate) > new Date()
                              ? " bg-gradient-to-r from-[#22c55e] to-[#3B82F6]"
                              : "badge-ghost"
                          }`}
                        >
                          {new Date(event.eventDate) > new Date()
                            ? "Active"
                            : "Completed"}
                        </span>
                      </div>
                    </div>
                    <div className="card-actions">
                      <Link to={`/update-event/${event._id}`}>
                        <button className="btn btn-sm   bg-gradient-to-r from-[#22c55e] to-[#3B82F6]">
                          Edit
                        </button>
                      </Link>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {event.description?.substring(0, 150) ||
                      "No description available."}
                    ...
                  </p>
                  <div className="text-xs text-gray-500 flex flex-wrap gap-4">
                    <span className="flex justify-center items-center gap-1">
                      <BsCalendarDate size={15}></BsCalendarDate>{" "}
                      {new Date(event.eventDate).toLocaleDateString()}
                    </span>
                    <span className="flex justify-center items-center gap-1">
                      <IoLocationOutline size={15}></IoLocationOutline>{" "}
                      {event.location}
                    </span>
                    <span className="flex justify-center items-center gap-1">
                      <IoPeopleOutline size={15}></IoPeopleOutline>{" "}
                      {event.participants?.length || 0} participants
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-10">
              You have not created any events yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;
