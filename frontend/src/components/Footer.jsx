const Footer = () => {
  return (
    <footer className="bg-[#1b1b1b] py-10 mt-auto border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-sm text-gray-400">
            <p>© 2023 Modern Home Design & Gardening. All right reserved.</p>
          </div>
          
          <div className="flex space-x-6 text-gray-400">
             <a href="#" className="hover:text-white"><i className="ti-facebook"></i> Facebook</a>
             <a href="#" className="hover:text-white"><i className="ti-youtube"></i> Youtube</a>
             <a href="#" className="hover:text-white"><i className="ti-whatsapp"></i> WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
