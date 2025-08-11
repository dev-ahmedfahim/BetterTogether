import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import toast from "react-hot-toast";
import axiosSecure from "../api/axiosSecure";

const UpdateEvent = () => {
  const { id } = useParams(); // Get event ID from URL
  const navigate = useNavigate();

  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date());

  // Fetch the current event data when the component loads
  useEffect(() => {
    axiosSecure
      .get(`/api/events/${id}`)
      .then((res) => {
        setEventData(res.data);
        setStartDate(new Date(res.data.eventDate)); // Set the date picker to the event's date
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch event data:", error);
        toast.error("Could not load event data.");
        setLoading(false);
      });
  }, [id]);

  const handleUpdateEvent = async (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedData = {
      title: form.title.value,
      description: form.description.value,
      eventType: form.eventType.value,
      thumbnail: form.thumbnail.value,
      location: form.location.value,
      eventDate: startDate,
    };

    try {
      await axiosSecure.put(`/api/events/${id}`, updatedData);
      toast.success("Event updated successfully!");
      navigate("/manage-events"); // Go back to the manage events page
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to update event.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!eventData) {
    return <div className="text-center py-20">Event not found.</div>;
  }

  return (
    <div className="py-10 bg-gradient-to-br from-green-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link to="/manage-events" className="btn btn-ghost mb-4">
            ← Back to Manage Events
          </Link>

          <div className="bg-base-100 rounded-2xl shadow-xl p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold">Update Event</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Edit your event details and keep your community engaged.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleUpdateEvent} className="space-y-6">
              <h3 className="text-xl font-semibold border-b pb-2">
                Event Details
              </h3>

              {/* Event Title */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">Event Title</span>
                </label>
                <input
                  type="text"
                  name="title"
                  defaultValue={eventData.title}
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">Description</span>
                </label>
                <textarea
                  name="description"
                  defaultValue={eventData.description}
                  className="textarea textarea-bordered w-full h-24"
                  required
                ></textarea>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Event Type */}
                <div>
                  <label className="label">
                    <span className="label-text font-medium">Event Type</span>
                  </label>
                  <select
                    name="eventType"
                    defaultValue={eventData.eventType}
                    className="select select-bordered w-full"
                    required
                  >
                    <option>Cleanup</option>
                    <option>Plantation</option>
                    <option>Donation</option>
                    <option>Education</option>
                    <option>Community Service</option>
                  </select>
                </div>

                {/* Thumbnail URL */}
                <div>
                  <label className="label">
                    <span className="label-text font-medium">
                      Thumbnail Image URL
                    </span>
                  </label>
                  <input
                    type="url"
                    name="thumbnail"
                    defaultValue={eventData.thumbnail}
                    className="input input-bordered w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Location */}
                <div>
                  <label className="label">
                    <span className="label-text font-medium">Location</span>
                  </label>
                  <input
                    type="text"
                    name="location"
                    defaultValue={eventData.location}
                    className="input input-bordered w-full"
                    required
                  />
                </div>

                {/* Event Date */}
                <div>
                  <label className="label">
                    <span className="label-text font-medium">Event Date</span>
                  </label>
                  <DatePicker
                    className="input input-bordered w-full"
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    minDate={new Date()}
                    dateFormat="MMMM d, yyyy"
                    required
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => navigate("/manage-events")}
                  className="btn"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Event
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateEvent;
