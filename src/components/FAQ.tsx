import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
 const { t } = useLanguage();
 const [openIndex, setOpenIndex] = useState<number | null>(null);

 const faqs = [
 { 
 q: 'How do Artisan products work, and what percentage goes to the Artisans vs. ESPA Foundation?', 
 a: 'Our handcrafted cultural collection (Shoqa, Pakol, Khoi, Khalta, Banain, and Lae) is made directly by artisans in northern Pakistan. From every sale, 60% goes directly to the Artisans as fair pay for their craftsmanship and labor, while ESPA Foundation keeps 30% strictly for its educational cause (building rural community libraries and funding need- and merit-based scholarships). The remaining 10% covers packaging, delivery coordination, and payment handling.' 
 },
 { 
 q: 'What payment methods are accepted at checkout?', 
 a: 'On our checkout page, you can pay conveniently using Cash on Delivery (COD) anywhere across Pakistan, scan and pay online via QR Code (Raast, JazzCash, Easypaisa, or bank app), or pay online via Debit/Credit Card. Orders of Rs. 5,000 or more qualify for free delivery.' 
 },
 { 
 q: 'How are donations and ESPA Foundation’s share of product sales used?', 
 a: 'Funds are used to build modern, fully-equipped libraries in rural schools, provide digital library laptops, and fund merit- and need-based scholarships for students across underserved mountain communities.' 
 },
 { 
 q: 'What percentage of direct donations goes to programs vs. operations?', 
 a: '100% of direct public donations go straight to funding our libraries and scholarships, while product revenue transparently divides 60% to artisans, 30% to ESPA education programs, and 10% to fulfillment.' 
 },
 { 
 q: 'Is my donation tax-deductible?', 
 a: 'Yes. ESPA Foundation operates as a registered non-profit organization, making direct financial contributions eligible for tax receipts according to applicable local regulations.' 
 },
 { 
 q: 'Can I volunteer with ESPA Foundation?', 
 a: 'Yes! We are always looking for passionate individuals. You can join our on-ground teams in Gilgit for library construction and book drives, or volunteer virtually by mentoring our scholarship students from anywhere in the world.' 
 },
 { 
 q: 'How do you protect the privacy of the children you serve?', 
 a: 'We have strict safeguarding policies. We only share stories and photos of our students with explicit, informed consent from their parents or guardians. In many cases, we change names or obscure identities in public materials to ensure the safety and privacy of minors.' 
 }
 ];

 return (
 <section id="faq" className="bg-[#8A302B] py-16 md:py-24 text-white transition-colors duration-300">
 <div className="max-w-6xl mx-auto px-4 md:px-16">
 <div className="text-center mb-12 md:mb-20">
 <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight mb-2 md:mb-3 text-white">Frequently Asked Questions</h2>
 </div>
 
 <div className="flex flex-col gap-4">
 {faqs.map((faq, i) => (
 <div key={i} className="border-b border-white/15 overflow-hidden transition-colors duration-300">
 <button 
 onClick={() => setOpenIndex(openIndex === i ? null : i)}
 className="w-full py-6 flex items-center justify-between text-left focus:outline-none cursor-pointer group"
 >
 <span className="font-display text-xl md:text-2xl font-bold pr-8 text-white group-hover:text-white/80 transition-colors">{faq.q}</span>
 <span className="flex-shrink-0 text-white/70 group-hover:text-white transition-colors">
 {openIndex === i ? <Minus size={24} /> : <Plus size={24} />}
 </span>
 </button>
 
 {openIndex === i && (
 <div
 >
 <p className="text-justify pb-4 md:pb-6 font-sans text-lg text-white/80 transition-colors duration-300">
 {faq.a}
 </p>
 </div>
 )}
 
 </div>
 ))}
 </div>
 </div>
 </section>
 );
}
