import React from "react";

const FooterPage = () => {
  return (
    <div>
      <footer className="text-white dark:bg-gray-900 bg-[#0F3661]">
        <div className="mx-auto w-full max-w-screen-xl">
          {/* <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-4 ps-32">
        <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Company</h2>
            <ul className="text-white e font-medium">
                <li className="mb-4">
                    <a href="#" className=" hover:underline">About</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Careers</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Brand Center</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Blog</a>
                </li>
            </ul>
        </div>
        <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Products</h2>
            <ul className="text-white  font-medium">
                <li className="mb-4">
                    <a href="#" className=" hover:underline">Still</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Products2</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Products3 </a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Products</a>
                </li>
            </ul>
        </div>
        <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Help center</h2>
            <ul className="text-white  font-medium">
                <li className="mb-4">
                    <a href="#" className="hover:underline">Discord Server</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Twitter</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Facebook</a>
                </li>
                <li className="mb-4">
                    <a href="#" className="hover:underline">Contact Us</a>
                </li>
            </ul>
        </div>
    
        <div>
            <h2 className="mb-6 text-sm font-semibold text-white uppercase dark:text-white">Contact</h2>
            Phone no.:+91 99890 38499;
            mail:ravmesh@gamil.com
            GC87+85H, Phase 2, Mahadevpur Colony, Hyderabad, Telangana 500055
        </div>
        
    </div> */}

          <div
            className="px-4 py-6 bg-[#0F3661] 
     dark:bg-gray-700  md:justify-end"
          >
            <div className="flex mt-4 sm:justify-center md:mt-0 space-x-5 rtl:space-x-reverse">
              <a
                href="#"
                className="text-white hover:text-white dark:hover:text-white"
              >
                <svg
                  className="w-4 h-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 8 19"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.135 3H8V0H6.135a4.147 4.147 0 0 0-4.142 4.142V6H0v3h2v9.938h3V9h2.021l.592-3H5V3.591A.6.6 0 0 1 5.592 3h.543Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="sr-only">Facebook page</span>
              </a>

              <a href="ravmeshindustries@gmail.com" className="text-white font-bold hover:text-white dark:hover:text-white">
  <svg fill="currentColor" className="w-5 h-5" aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" d="M21,7.38246601 L21,5 L3,5 L3,7.38199365 L12.0000224,11.8824548 L21,7.38246601 Z M21,9.61853399 L11.9999776,14.1185452 L3,9.61810635 L3,19 L21,19 L21,9.61853399 Z M3,3 L21,3 C22.1045695,3 23,3.8954305 23,5 L23,19 C23,20.1045695 22.1045695,21 21,21 L3,21 C1.8954305,21 1,20.1045695 1,19 L1,5 C1,3.8954305 1.8954305,3 3,3 Z"/>
  </svg>
  <span className="sr-only">Inbox</span>
</a>



              <a
                href="tel:+91 97001 18890"
                className="text-white hover:text-white dark:hover:text-white"
              >
                <svg
                  className="w-4 h-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.59 15.41a2.73 2.73 0 0 0-3.85 0l-1.2 1.2a13.41 13.41 0 0 1-6.15-6.15l1.2-1.2a2.73 2.73 0 0 0 0-3.85L7.1 3.41a2.73 2.73 0 0 0-3.85 0L2 4.66c-.73.73-1.05 1.75-.89 2.75A17.67 17.67 0 0 0 17 22.89c1 .16 2.02-.16 2.75-.89l1.25-1.25a2.73 2.73 0 0 0 0-3.85l-1.41-1.49Z" />
                </svg>
                <span className="sr-only">Call Admin</span>
              </a>

              <a
                href="https://www.youtube.com/@ravmeshindustries3501"
                className="text-white hover:text-white dark:hover:text-white"
              >
                <svg
                  className="w-4 h-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.499 6.203a2.86 2.86 0 0 0-2.012-2.046C19.308 3.5 12 3.5 12 3.5s-7.308 0-9.487.657a2.86 2.86 0 0 0-2.012 2.046C0 8.401 0 12 0 12s0 3.599.501 5.797a2.86 2.86 0 0 0 2.012 2.046C4.692 20.5 12 20.5 12 20.5s7.308 0 9.487-.657a2.86 2.86 0 0 0 2.012-2.046C24 15.599 24 12 24 12s0-3.599-.501-5.797zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
                </svg>
                <span className="sr-only">YouTube account</span>
              </a>
            </div>
          </div>
        </div>
        <div className="text-lg pb-4   text-white bg-[#0F3661] dark:text-gray-300 sm:text-center">
          © 2023 <a href="https://flowbite.com/">Flowbite™</a>. All Rights
          Reserved.
        </div>
      </footer>
    </div>
  );
};

export default FooterPage;
