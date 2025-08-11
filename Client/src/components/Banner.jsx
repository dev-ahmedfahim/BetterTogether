import { Link } from "react-router";

const Banner = () => {
  return (
    <div className="relative bg-gradient-to-r from-green-50 via-blue-50 to-teal-50 dark:bg-gradient-to-r dark:from-gray-800 dark:via-gray-900 dark:to-gray-700 ">
      <div className="container mx-auto flex flex-col items-center py-3.5 md:py-12 justify-center  text-center px-4">
        {/* Floating Card: Left */}
        <div className="hidden md:flex absolute top-1/4 left-16 bg-white p-4 rounded-lg shadow-md flex-col items-center gap-2">
          <p className="text-3xl font-bold text-secondary">500+</p>
          <p className="text-sm text-gray-600">Active Volunteers</p>
        </div>

        {/* Floating Card: Right */}
        <div className="hidden md:flex absolute top-1/3 right-16 bg-white p-4 rounded-lg shadow-md flex-col items-center gap-2">
          <p className="text-3xl font-bold text-primary">150+</p>
          <p className="text-sm text-gray-600">Events Organized</p>
        </div>

        {/* Main Content */}
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-neutral-focus leading-tight">
            <span className="text-base-content">Create</span>
                      <span className="text-[#22c55e]"> Positive Impact </span><br />
                      <span className="text-base-content"> Through</span>
            <span className="text-[#3B82F6] "> Community Events</span>
          </h1>
          <p className="mt-6 text-lg text-gray-700">
            Join thousands of volunteers in organizing and participating in
            social development events that make a real difference in communities
            across Bangladesh.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/upcoming-events">
              <button className="btn bg-gradient-to-r from-[#22c55e] to-[#3B82F6]">
                Explore Events
              </button>
            </Link>
            <Link to="/create-event">
              <button className="btn  bg-gradient-to-r from-[#3B82F6]  to-[#22c55e] ">
                Create Event
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
