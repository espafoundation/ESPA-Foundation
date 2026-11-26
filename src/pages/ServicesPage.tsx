import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import TealBorderDivider from '../components/TealBorderDivider';

export default function ServicesPage() {
  const services = [
    {
      id: "pos",
      title: "Point-of-Sale",
      link: "/pos",
      desc: "Our comprehensive Point-of-Sale system designed for efficient management and transactions, tailored for the unique needs of local businesses and rural markets.",
      img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000",
    },
    {
      id: "library",
      title: "Digital Library",
      link: "/library/login",
      desc: "A robust digital library management tool providing laptops and software to digitally catalogue and manage collections in rural communities, reducing paper consumption and enhancing learning opportunities.",
      img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1000",
    },
    {
      id: "portal",
      title: "Alliance Portal",
      link: "/portal",
      desc: "An integrated portal for seamless management of organizational operations, offering transparent resource allocation and streamlined administration.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    },
    {
      id: "vcard",
      title: "Virtual Card",
      link: "/vcard/login",
      desc: "Modern digital cards replacing physical paper, reducing waste, and improving connectivity. Connect with community members and partners instantly.",
      img: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&q=80&w=1000",
    },
    {
      id: "signature",
      title: "Digital Signature",
      link: "/signature",
      desc: "Secure digital signature solutions designed to streamline verification and documentation processes across all our educational and operational initiatives.",
      img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>Services | ESPA Foundation</title>
        <meta name="description" content="Explore the services provided by ESPA Foundation." />
        <meta property="og:title" content="Services | ESPA Foundation" />
        <meta property="og:description" content="Explore the services provided by ESPA Foundation." />
      </Helmet>

      <section className="pt-20 pb-14 bg-white text-center px-4">
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-[#8A302B]">Our Services</h1>
      </section>

      <TealBorderDivider />

      <div className="flex flex-col">
        {services.map((service, idx) => {
          const isPrimaryBg = idx % 2 === 0; 
          const bgColor = isPrimaryBg ? 'bg-[#8A302B]' : 'bg-white';
          const textColor = isPrimaryBg ? 'text-white' : 'text-[#8A302B]';
          const descColor = isPrimaryBg ? 'text-white/80' : 'text-[#8A302B]/70';
          const isReversed = idx % 2 !== 0;

          return (
            <React.Fragment key={service.id}>
              <section className={`${bgColor} py-16 md:py-24 transition-colors duration-300`}>
                <div className="max-w-6xl mx-auto px-4 md:px-16 flex flex-col md:flex-row items-center gap-8 md:gap-16">
                  
                  {/* Image */}
                  <div className={`w-full md:w-1/2 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ${isPrimaryBg ? 'bg-black/20' : 'bg-[#8A302B]/5'} transition-all duration-300 relative group cursor-pointer ${isReversed ? 'md:order-2' : ''}`}>
                    <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  
                  {/* Text */}
                  <div className={`w-full md:w-1/2 ${isReversed ? 'md:order-1 text-left' : 'text-left'}`}>
                    <Link to={service.link} className="inline-block hover:opacity-80 transition-opacity">
                      <h2 className={`font-display text-3xl md:text-4xl font-bold tracking-tight mb-4 ${textColor}`}>
                        {service.title}
                      </h2>
                    </Link>
                    <p className={`font-sans text-xl font-normal leading-relaxed text-justify ${descColor}`}>
                      {service.desc}
                    </p>
                  </div>

                </div>
              </section>
              {idx < services.length - 1 && <TealBorderDivider />}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  );
}
