import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import EditableText from './EditableText';
import librariesImg from '../assets/images/program_community_libraries_1795673843552.jpg';
import scholarshipsImg from '../assets/images/program_student_scholarships_1795673845133.jpg';

export default function Programs() {
  const { t } = useLanguage();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const programs = [
    {
      number: '01',
      title: t('programs.p2.title'),
      desc: t('programs.p2.desc'),
      img: scholarshipsImg,
      alt: 'Young students in uniform smiling while reading and writing in a sunlit classroom',
    },
    {
      number: '02',
      title: t('programs.p1.title'),
      desc: t('programs.p1.desc'),
      img: librariesImg,
      alt: 'Students reading in a sunlit community school library equipped with bookshelves and a digital catalog laptop',
    },
  ];

  return (
    <section id="programs" className="bg-white py-16 md:py-24 border-t border-[#004B36]/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 md:px-16">
        <div className="mb-12 md:mb-16 text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#004B36] mb-3 [text-wrap:balance]">
            <EditableText id="programs_title" defaultText={t('programs.title')} as="span" />
          </h2>
          <div className="font-sans text-lg md:text-xl font-normal text-[#004B36]/75 leading-relaxed">
            <EditableText id="programs_subtitle" defaultText={t('programs.subtitle')} as="span" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {programs.map((program) => (
            <article key={program.number} className="flex flex-col group">
              <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#004B36]/5 border border-[#004B36]/12 mb-6 relative">
                {!failedImages[program.number] ? (
                  <img
                    src={program.img}
                    alt={program.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [program.number]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#EBF5F1] text-[#004B36] font-display font-bold text-lg">
                    {program.number}. {program.title}
                  </div>
                )}
              </div>

              <div className="flex flex-col flex-grow">
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-3 text-[#004B36]">
                  <span className="tabular-nums text-[#004B36]/50 mr-2">{program.number}.</span>
                  {program.title}
                </h3>
                <p className="text-justify font-sans text-base md:text-lg font-normal text-[#004B36]/75 leading-relaxed">
                  {program.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
