import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import axiosSecure from "../api/axiosSecure";
import toast from "react-hot-toast";

const EventDetails = () => {
  const { id } = useParams(); // Get the event ID from the URL
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch the specific event's details
    axiosSecure
      .get(`/api/events/${id}`)
      .then((res) => {
        setEvent(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch event details:", error);
        toast.error("Could not load event details.");
        setLoading(false);
      });
  }, [id]);

  const handleJoinEvent = () => {
    // Call the new backend endpoint to join the event
    axiosSecure
      .post(`/api/events/${id}/join`)
      .then((res) => {
        toast.success(res.data.message);
      })
      .catch((error) => {
        // Display error from the backend (e.g., "already joined")
        toast.error(error.response?.data?.message || "Failed to join event.");
      });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="text-center py-20">
        Event not found or you do not have access.
      </div>
    );
  }

  return (
    <div className="bg-base-200 dark:bg-gray-900 min-h-screen py-10 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-6">
          <Link
            to="/upcoming-events"
            className="btn  bg-gradient-to-r from-[#22c55e] to-[#3B82F6]"
          >
            ← Back to Events
          </Link>
        </div>

        <div className="bg-base-100 rounded-2xl shadow-xl overflow-hidden">
          {/* Event Image */}
          <div className="relative">
            <img
              src={event.thumbnail}
              alt={event.title}
              className="w-full h-64 object-cover"
            />
            <div className="badge  bg-gradient-to-r from-[#22c55e] to-[#3B82F6] absolute top-4 left-4">
              {event.eventType}
            </div>
          </div>

          <div className="p-8">
            {/* Header with Title and Join Button */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold">{event.title}</h1>
                <p className="text-sm text-gray-500 mt-1">
                  by Community Organizer
                </p>
              </div>
              <button
                onClick={handleJoinEvent}
                className="btn  bg-gradient-to-r from-[#22c55e] to-[#3B82F6] mt-4 sm:mt-0"
              >
                Join Event
              </button>
            </div>

            {/* Event Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y py-6">
              <div>
                <h3 className="font-semibold mb-1">Event Date</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {new Date(event.eventDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {event.location}
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Participants</h3>
                <p className="text-gray-600 dark:text-gray-400">
                 
                  {event.participants?.length || 0} Joined
                </p>
              </div>
            </div>

            {/* About Section */}
            <div className="mt-6">
              <h3 className="text-xl font-bold mb-2">About This Event</h3>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {event.description}
              </p>
            </div>

            {/* Final Call to Action */}
            <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
              <h3 className="font-bold text-lg">Ready to Make a Difference?</h3>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                Join this event and be part of positive change in your
                community. Every contribution matters!
              </p>
              <button
                onClick={handleJoinEvent}
                className="btn  bg-gradient-to-r from-[#22c55e] to-[#3B82F6] mt-4"
              >
                Join Event Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
