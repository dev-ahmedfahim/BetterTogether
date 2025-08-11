const Features = () => {
  return (
    <div className="bg-base-100 py-16">
      <div className="container mx-auto px-4">
       
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-neutral-focus dark:text-gray-100">
            Why Choose BetterTogether?
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Our platform makes it easy to organize, discover, and participate in
            meaningful social development events in your community.
          </p>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         
          <div className="card bg-base-100  p-6 text-center items-center shadow-sm hover:shadow-xl transition-shadow">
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                ></path>
              </svg>
            </figure>
            <h3 className="text-lg font-semibold mb-2">
              Easy Event Management
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Create and manage social development events with our intuitive
              platform.
            </p>
          </div>

        
          <div className="card bg-base-100  p-6 text-center items-center shadow-sm hover:shadow-xl transition-shadow">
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
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
            </figure>
            <h3 className="text-lg font-semibold mb-2">Community Building</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Connect with like-minded individuals and build stronger
              communities.
            </p>
          </div>

         
          <div className="card bg-base-100 p-6 text-center items-center shadow-lg hover:shadow-xl transition-shadow">
            <figure className="mb-4">
              {/* Icon */}
              <svg
                className="w-12 h-12 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                ></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
              </svg>
            </figure>
            <h3 className="text-lg font-semibold mb-2">Local Impact</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Find and participate in events happening in your local area.
            </p>
          </div>

          {/* Feature Card 4 */}
          <div className="card bg-base-100  p-6 text-center items-center shadow-sm hover:shadow-xl transition-shadow">
            <figure className="mb-4">
              {/* Icon */}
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
            <h3 className="text-lg font-semibold mb-2">Social Good</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Make a meaningful difference through organized social service
              activities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
