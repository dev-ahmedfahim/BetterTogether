import { useEffect, useState } from "react";
import axiosSecure from "../api/axiosSecure";
import { Link } from "react-router";

const JoinedEvents = () => {
  const [joinedEvents, setJoinedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch the events the logged-in user has joined
    axiosSecure
      .get("/api/events/joined-events")
      .then((res) => {
        setJoinedEvents(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch joined events:", error);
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

  // Calculate stats
  const totalJoined = joinedEvents.length;
  const upcomingJoined = joinedEvents.filter(
    (e) => new Date(e.eventDate) > new Date()
  ).length;
  const completedJoined = totalJoined - upcomingJoined;

  return (
    <div className="bg-base-200 min-h-screen p-4 sm:p-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Joined Events</h1>
          <p className="text-gray-500 mt-1">
            Track your community involvement and upcoming events
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Cards for stats: Total, Upcoming, Completed */}
          <div className="card bg-base-100 p-6 shadow flex-row items-center gap-4">
            <div className="bg-secondary/20 p-3 rounded-full">
              <svg
                className="w-6 h-6 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                ></path>
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold">{totalJoined}</h2>
              <p className="text-gray-500">Total Events Joined</p>
            </div>
          </div>
          <div className="card bg-base-100 p-6 shadow flex-row items-center gap-4">
            <div className="bg-primary/20 p-3 rounded-full">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold">{upcomingJoined}</h2>
              <p className="text-gray-500">Upcoming Events</p>
            </div>
          </div>
          <div className="card bg-base-100 p-6 shadow flex-row items-center gap-4">
            <div className="bg-info/20 p-3 rounded-full">
              <svg
                className="w-6 h-6 text-info"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold">{completedJoined}</h2>
              <p className="text-gray-500">Completed Events</p>
            </div>
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {joinedEvents.length > 0 ? (
            joinedEvents.map((event) => (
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
                  <h2 className="card-title text-xl mb-2">{event.title}</h2>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="badge bg-gradient-to-r from-[#22c55e] to-[#3B82F6]">
                      {event.eventType}
                    </span>
                    <span
                      className={`badge ${
                        new Date(event.eventDate) > new Date()
                          ? "bg-gradient-to-r from-[#22c55e] to-[#3B82F6] "
                          : "badge-ghost"
                      }`}
                    >
                      {new Date(event.eventDate) > new Date()
                        ? "Upcoming"
                        : "Completed"}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {event.description.substring(0, 150)}...
                  </p>
                  <div className="card-actions justify-end mt-2">
                    <Link to={`/event/${event._id}`}>
                      <button className="btn btn-sm bg-gradient-to-r from-[#22c55e] to-[#3B82F6]">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-10">
              You have not joined any events yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default JoinedEvents;
