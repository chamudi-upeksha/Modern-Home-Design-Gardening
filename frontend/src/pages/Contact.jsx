import React from 'react';

const Contact = () => {
  return (
    <div className="bg-[#1b1b1b] min-h-screen pt-32 pb-12 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold uppercase tracking-wider mb-2">Get in <span className="text-yellow-500">Touch</span></h2>
        <div className="w-16 h-0.5 bg-yellow-500 mb-8"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="text-yellow-500 mt-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm text-gray-400 mb-1">Phone</h4>
                <p className="text-lg">071 8 04 22 22</p>
                <p className="text-lg">077 4 04 22 22</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-yellow-500 mt-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm text-gray-400 mb-1">Email</h4>
                <p className="text-lg text-yellow-500 hover:text-white transition-colors cursor-pointer">info@modernhomedesign.lk</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-yellow-500 mt-1">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm text-gray-400 mb-1">Locations</h4>
                <p className="text-lg mb-2">No. 320/2, Rathnapura Road, Balangoda.</p>
                <p className="text-lg">Highlevel Road, Panagoda, Homagama.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-black p-8 rounded border border-gray-800 space-y-4">
            <div>
              <input type="text" placeholder="Your Name" className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
            </div>
            <div>
              <input type="email" placeholder="Your Email" className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
            </div>
            <div>
              <input type="text" placeholder="Subject" className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500" />
            </div>
            <div>
              <textarea placeholder="Message" rows="4" className="w-full bg-gray-900 border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-yellow-500"></textarea>
            </div>
            <button type="button" className="w-full bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-3 px-4 rounded transition-colors uppercase tracking-wider">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
