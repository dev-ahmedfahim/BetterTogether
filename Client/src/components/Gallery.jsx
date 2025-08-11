const Gallery = () => {
  return (
    <div className="bg-base-100 py-20">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-neutral-focus dark:text-gray-100">
            Community in Action
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            See the amazing work our community has accomplished through various
            social development events.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Image 1 */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://i.ibb.co/dskNGKHP/volunteer.jpg"
              alt="Community event 1"
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>

          {/* Image 2 */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://i.ibb.co/200V7Tfw/volunteer2.jpg"
              alt="Community event 2"
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>

          {/* Image 3 */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://i.ibb.co/1fVj2JZp/volunteer3.jpg"
              alt="Community event 3"
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>

          {/* Image 4 */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://i.ibb.co/93VDFgLV/volunteer4.jpg"
              alt="Community event 4"
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>

          {/* Image 5 */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://i.ibb.co/k66R1fq5/volunteer5.jpg"
              alt="Community event 5"
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>

          {/* Image 6 */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src="https://i.ibb.co/qMgjqW5j/volunteer6.jpg"
              alt="Community event 6"
              className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
