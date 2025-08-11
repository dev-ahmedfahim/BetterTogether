const EventTypes = () => {
  return (
    <div className="bg-base-200 dark:bg-neutral-focus py-20">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-neutral-focus dark:text-gray-100">
            Types of Events We Support
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            From environmental conservation to education, we support various
            types of social development initiatives.
          </p>
        </div>

        {/* Event Type Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1: Cleanup Drives */}
          <div className="card bg-base-100 p-8 text-center items-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <figure className="mb-4">
              <svg
                className="w-12 h-12 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                ></path>
              </svg>
            </figure>
            <h3 className="text-xl font-semibold mb-2">Cleanup Drives</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Join community cleanup initiatives to keep our environment
              pristine.
            </p>
          </div>

          {/* Card 2: Tree Plantation */}
          <div className="card bg-base-100 p-8 text-center items-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <figure className="mb-4">
              <svg
                className="w-12 h-12 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13l-3 3m0 0l-3-3m3 3v12"
                ></path>
              </svg>
            </figure>
            <h3 className="text-xl font-semibold mb-2">Tree Plantation</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Plant trees and contribute to a greener, more sustainable future.
            </p>
          </div>

          {/* Card 3: Donation Campaigns */}
          <div className="card bg-base-100 p-8 text-center items-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <figure className="mb-4">
              <svg
                className="w-12 h-12 text-red-500"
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
            </figure>
            <h3 className="text-xl font-semibold mb-2">Donation Campaigns</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Organize and participate in donation drives for those in need.
            </p>
          </div>

          {/* Card 4: Educational Programs */}
          <div className="card bg-base-100 p-8 text-center items-center shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <figure className="mb-4">
              <svg
                className="w-12 h-12 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                ></path>
              </svg>
            </figure>
            <h3 className="text-xl font-semibold mb-2">Educational Programs</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Support education initiatives and knowledge sharing programs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventTypes;
