import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content px-4">
      <div className="container mx-auto py-10">
     
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
         
          <div className="flex flex-col items-center md:items-start">
        
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold mb-4 text-secondary"
            >
              <span className="text-[#22C55E]">BetterTogether</span>
            </Link>
            <p className="max-w-xs text-sm">
              Connecting communities through meaningful social development
              events.
            </p>
            <div className="flex gap-4 mt-4">
            
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"></path>
                </svg>
              </a>
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.299 1.634 4.208 3.791 4.649-.65.177-1.338.213-2.03.184.616 1.954 2.443 3.377 4.604 3.417-1.823 1.424-4.053 2.149-6.333 2.016.894 5.234 6.421 8.358 12.08 6.267 4.72-1.72 7.95-6.364 7.64-11.643.951-.688 1.778-1.548 2.427-2.528z"></path>
                </svg>
              </a>
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                </svg>
              </a>
            </div>
          </div>

         
          <div className="flex flex-col items-center md:items-start">
            <h6 className="font-bold mb-4">Quick Links</h6>
            <Link to="/" className="link link-hover mb-2">
              Home
            </Link>
            <Link to="/upcoming-events" className="link link-hover mb-2">
              Upcoming Events
            </Link>
            <a className="link link-hover mb-2">About us</a>
            <a className="link link-hover">Contact</a>
          </div>

       
          <div className="flex flex-col items-center md:items-start">
            <h6 className="font-bold mb-4">Event Types</h6>
            <a className="link link-hover mb-2">Cleanup Drives</a>
            <a className="link link-hover mb-2">Tree Plantation</a>
            <a className="link link-hover mb-2">Donation Campaigns</a>
            <a className="link link-hover">Community Service</a>
          </div>

         
          <div className="flex flex-col items-center md:items-start">
            <h6 className="font-bold mb-4">Contact Info</h6>
            <a className="flex gap-2 items-center mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              Dhaka, Bangladesh
            </a>
            <a className="flex gap-2 items-center mb-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              +880 123 456 789
            </a>
            <a className="flex gap-2 items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              info@bettertogether.com
            </a>
          </div>
        </div>

      
        <div className="mt-10 pt-8 border-t border-gray-700 text-sm flex flex-col md:flex-row justify-between items-center text-center">
      
          <p className="mb-4 md:mb-0">
            © 2024 BetterTogether. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a className="link link-hover">Privacy Policy</a>
            <a className="link link-hover">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
