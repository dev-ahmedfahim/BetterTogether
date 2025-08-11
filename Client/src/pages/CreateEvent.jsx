import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import axiosSecure from "../api/axiosSecure"; 

const CreateEvent = () => {
  const [startDate, setStartDate] = useState(new Date());
  const navigate = useNavigate();

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    const form = e.target;
    const eventData = {
      title: form.title.value,
      description: form.description.value,
      eventType: form.eventType.value,
      thumbnail: form.thumbnail.value,
      location: form.location.value,
      eventDate: startDate,
    };

    try {
      await axiosSecure.post("/api/events", eventData);

      toast.success("Event created successfully!");
      navigate("/upcoming-events");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to create event.");
    }
  };

  return (
    <div className="py-10 bg-gradient-to-br from-green-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-base-100 rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold">Create New Event</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Organize a social development event and bring your community
              together.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleCreateEvent} className="space-y-6">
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
                placeholder="Enter event title"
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
                className="textarea textarea-bordered w-full h-24"
                placeholder="Describe your event..."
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
                  className="select select-bordered w-full"
                  required
                >
                  <option disabled selected>
                    Select event type
                  </option>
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
                  placeholder="Enter image URL"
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
                  placeholder="Enter event location"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {/* Event Date */}
              <div>
                <label className="label">
                  <span className="label-text font-medium">Event Date</span>
                </label>
                <div>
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
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="btn  w-full text-lg text-white  bg-gradient-to-r from-[#22c55e] to-[#3B82F6]"
              >
                Create Event
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
