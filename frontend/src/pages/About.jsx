import React, { useEffect, useState } from 'react';
import axios from 'axios';

const About = () => {
  const [content, setContent] = useState({});

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/page-contents');
        const contentMap = {};
        res.data.forEach(c => {
          contentMap[c.section_key] = c;
        });
        setContent(contentMap);
      } catch (e) {
        console.error(e);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="bg-[#1b1b1b] min-h-screen pt-32 pb-12 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold uppercase tracking-wider mb-2">
          {content['about_title']?.title || 'About Us'}
        </h2>
        <div className="w-16 h-0.5 bg-yellow-500 mb-8"></div>
        
        <div className="row flex flex-wrap">
          <div className="col-md-12 w-full mb-10 text-center md:text-left">
            <p className="mb-4 leading-relaxed text-gray-300">
              {content['about_desc_en']?.body || 'According to the principles of architecture and according to modern architectural techniques, environmentally friendly and suitable for the geography for 25 years, we have been providing all the services including all the work related to the design and landscaping of local and foreign countries, we will give way to your sweet dream.'}
            </p>
            <div className="font-sinhala leading-relaxed text-gray-400">
              {content['about_desc_si']?.body || 'වාස්තු විද්‍යානුකුල මූලධර්ම වලට අනුව හා නවීන ගෘහ නිර්මාණ ශිල්පීය ක්‍රමෝපායන්ට අනුව පරිසර හිතකාමී හා භුවිෂමතාවන්ට ගැලපෙන පරිදි අවුරුදු 25 ක් තිස්සේ දේශීය හා විදේශීය සැලසුම් නිර්මාණකරනය හා භූමි අලංකරණයට අදාල සියලු කාර්යයන් ඇතුළු සියලු සේවා සපයමින්, ඔබේ සොඳුරු සිහිනයට අපි පාර කියන්නෙමු.'}
            </div>
          </div>
          
          <div className="col-md-6 w-full md:w-1/2 px-2 mb-8">
            <div className="about-img relative border border-gray-700 p-2">
              <iframe className="map w-full h-[400px] border-0 grayscale hover:grayscale-0 transition duration-500" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.9410631178894!2d80.69738911527499!3d6.654227523474671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x60df286a2ce02ae8!2zNsKwMzknMTUuMiJOIDgwwrA0MSc1OC41IkU!5e0!3m2!1sen!2slk!4v1673282182003!5m2!1sen!2slk" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              <div className="absolute bottom-0 left-0 bg-black/80 px-4 py-2 text-white font-bold uppercase tracking-wider">Balangoda Office</div>
            </div>
          </div>

          <div className="col-md-6 w-full md:w-1/2 px-2 mb-8">
            <div className="about-img relative border border-gray-700 p-2">
              <iframe className="map w-full h-[400px] border-0 grayscale hover:grayscale-0 transition duration-500" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.414664946442!2d79.99168351527507!3d6.840788621290017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xcd8fb48838329319!2zNsKwNTAnMjYuOCJOIDc5wrA1OSczNy45IkU!5e0!3m2!1sen!2slk!4v1673331730771!5m2!1sen!2slk" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              <div className="absolute bottom-0 left-0 bg-black/80 px-4 py-2 text-white font-bold uppercase tracking-wider">Homagama Office</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
