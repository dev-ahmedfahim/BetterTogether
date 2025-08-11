import { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios"; 
import { BsCalendarDate } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { IoPeopleOutline } from "react-icons/io5";

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [eventType, setEventType] = useState("");

  useEffect(() => {
    setLoading(true);
   
    axios
      .get(
        `https://better-together-server-side.vercel.app/api/events?search=${searchTerm}&eventType=${eventType}`
      )
      .then((res) => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch events:", error);
        setLoading(false);
      });
  }, [searchTerm, eventType]);

  return (
    <div className="bg-base-100 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-focus dark:text-gray-100">
            Upcoming Events
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover and join amazing social development events happening in
            your community. Make a difference while connecting with like-minded
            people.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-8 p-4 bg-base-200 rounded-lg flex flex-col md:flex-row gap-4 items-center">
          <input
            type="text"
            placeholder="Search events by name..."
            className="input input-bordered w-full md:flex-1"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="select select-bordered w-full md:w-auto"
            onChange={(e) => setEventType(e.target.value)}
            defaultValue=""
          >
            <option value="">All Types</option>
            <option>Cleanup</option>
            <option>Plantation</option>
            <option>Donation</option>
            <option>Education</option>
            <option>Community Service</option>
          </select>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.length > 0 ? (
              events.map((event) => (
                <div
                  key={event._id}
                  className="card bg-base-100 shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300"
                >
                  <figure className="relative">
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="h-56 w-full object-cover"
                    />
                    <div className="badge  bg-gradient-to-r from-[#22c55e] to-[#3B82F6] text-base-content absolute top-4 left-4">
                      {event.eventType}
                    </div>
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title text-lg font-bold">
                      {event.title}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {event.description?.substring(0, 100)}...
                    </p>
                    <div className="mt-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                      <p className="flex items-center gap-2">
                        <span>
                          <BsCalendarDate size={20} color="#22c55e" />
                        </span>
                        {new Date(event.eventDate).toLocaleDateString()}
                      </p>
                      <p className="flex items-center gap-2">
                        <span>
                          <IoLocationOutline size={20} color="#3B82F6" />
                        </span>
                        {event.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <span>
                          <IoPeopleOutline size={20} color="#3B82F6" />
                        </span>
                        {event.participants?.length || 0} participants
                      </p>
                    </div>
                    <div className=" justify-center mt-4">
                      <Link to={`/event/${event._id}`}>
                        <button className="btn  bg-gradient-to-r from-[#22c55e] to-[#3B82F6] btn-full w-full">
                          View Event
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center py-20 col-span-full">
                No upcoming events found matching your criteria.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingEvents;
