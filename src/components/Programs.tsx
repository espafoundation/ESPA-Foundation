import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import EditableText from './EditableText';
import heritageImg from '../assets/images/program_cultural_heritage_1795673842713.jpg';
import livelihoodsImg from '../assets/images/program_artisan_livelihoods_1795673843738.jpg';
import librariesImg from '../assets/images/program_community_libraries_1795673843552.jpg';
import scholarshipsImg from '../assets/images/program_student_scholarships_1795673845133.jpg';

interface ProgramPillar {
  number: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
}

export default function Programs() {
  const { t } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const pillars: ProgramPillar[] = [
    {
      number: '01',
      title: 'Preserving Cultural Heritage',
      desc: "We safeguard northern Pakistan's centuries-old weaving, needlework, wool-felting, and woodcarving traditions, bringing heritage crafts such as Shoqa, Pakol, Khoi, Khalta, Banain, and Lae to wider audiences so traditional artistry continues to thrive.",
      img: heritageImg,
      alt: 'Traditional northern Pakistani weaver crafting geometric wool fabric on a wooden handloom',
    },
    {
      number: '02',
      title: 'Creating Job Opportunities',
      desc: 'Every handcrafted piece creates dignified, reliable employment for local artisans, weavers, knitters, and embroiders. Makers are paid directly and fairly for their craftsmanship, strengthening household incomes across mountain villages.',
      img: livelihoodsImg,
      alt: 'Local artisans crafting traditional wool Pakol caps and hand-embroidered textiles in a sunlit workshop',
    },
    {
      number: '03',
      title: 'Building Community Libraries',
      desc: 'Proceeds dedicated from artisan product sales alongside donor contributions directly fund physical and digital community libraries in rural schools, equipping classrooms with books, reading spaces, and digital library tools.',
      img: librariesImg,
      alt: 'Students reading in a sunlit community school library equipped with bookshelves and a digital catalog laptop',
    },
    {
      number: '04',
      title: 'Need & Merit-Based Scholarships',
      desc: 'We award partial and full educational scholarships based on financial need and academic merit, ensuring deserving students can stay in school and pursue their education rather than leaving the classroom for daily wage labor.',
      img: scholarshipsImg,
      alt: 'Young students in uniform smiling while reading and writing in a sunlit northern mountain classroom',
    },
  ];

  return (
    <section id="programs" className="bg-white py-16 md:py-24 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 md:px-16">
        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#8A302B] mb-3 [text-wrap:balance]">
            <EditableText id="programs_title" defaultText={t('programs.title')} as="span" />
          </h2>
          <div className="font-sans text-lg md:text-xl font-normal text-[#8A302B]/75 leading-relaxed">
            <EditableText id="programs_subtitle" defaultText={t('programs.subtitle')} as="span" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="flex flex-col group">
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#8A302B]/5 border border-[#8A302B]/12 mb-6 relative">
                {!failedImages[pillar.number] ? (
                  <img
                    src={pillar.img}
                    alt={pillar.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [pillar.number]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#FAF6EA] text-[#8A302B] font-display font-bold text-lg">
                    {pillar.number}. {pillar.title}
                  </div>
                )}
              </div>

              <div className="flex flex-col flex-grow">
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-3 text-[#8A302B]">
                  <span className="tabular-nums text-[#8A302B]/55 mr-2">{pillar.number}.</span>
                  {pillar.title}
                </h3>
                <p className="text-justify font-sans text-base md:text-lg font-normal text-[#8A302B]/75 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
