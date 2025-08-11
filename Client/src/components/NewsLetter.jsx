const NewsLetter = () => {
  return (
    // Section with your custom brand gradient
    <div className="py-20 bg-gradient-to-r from-[#22C55E] to-[#3B82F6]">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white">
            Stay Updated with Our Newsletter
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Get notified about upcoming events, success stories, and
            opportunities to make a difference in your community.
          </p>

          {/* Form container with "glassmorphism" effect */}
          <div className="mt-8 bg-white/20 backdrop-blur-sm p-6 rounded-2xl shadow-lg">
            <form
              onSubmit={(e) => e.preventDefault()} // Prevents form from submitting
              className="flex flex-col sm:flex-row gap-4"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="input input-bordered w-full text-neutral-focus"
              />
              <button
                type="submit"
                className="btn bg-gradient-to-r from-[#3B82F6]  to-[#22c55e]"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-white/70 mt-4">
              No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
