import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLocation } from 'react-router-dom';

const DetailRow = ({ label, value, subValue, highlight = false }: { label: string, value: string, subValue?: string, highlight?: boolean }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success(`${label} copied!`, {
      style: {
        background: '#8A302B',
        color: '#fff',
        borderRadius: '12px'
      }
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-start justify-between group py-1">
      <div>
        <span className="text-white/60 block text-xs uppercase tracking-wider mb-1 font-medium">{label}</span>
        <span className={`font-medium ${highlight ? 'font-semibold text-xl' : 'text-lg tracking-wide break-all'}`}>{value}</span>
        {subValue && <span className="italic text-white/80 text-sm block mt-1">{subValue}</span>}
      </div>
      <button 
        onClick={handleCopy}
        className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-all flex-shrink-0 ml-4 mt-1 active:scale-95"
        title="Copy to clipboard"
      >
        {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
      </button>
    </div>
  );
};

export default function Donate() {
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('success')) {
      toast.success('Thank you for your generous donation!', { duration: 5000 });
    } else if (params.get('canceled')) {
      toast.error('Donation process was canceled.');
    }
  }, [location]);

  const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="text-center max-w-3xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-[#8A302B] mb-6 tracking-tight"
      >
        {title}
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-lg text-stone-600 leading-relaxed"
      >
        {subtitle}
      </motion.p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-white pt-16 md:pt-20 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Make a Donation" 
            subtitle="You can support the ESPA Foundation directly by making a secure online donation or a bank transfer to one of our regional accounts below. Your contribution helps us expand educational access globally."
          />
        </div>
      </section>

      <section className="pt-4 pb-16 md:pt-6 md:pb-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Canada */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#8A302B] text-white rounded-3xl p-8 md:p-10 shadow-xl flex flex-col h-full"
          >
            <h3 className="text-2xl font-bold mb-8 border-b border-white/20 pb-4">
              Canadian Donors
            </h3>
            <div className="space-y-4 flex-grow text-[15px]">
              <DetailRow label="Bank Name" value="Citibank NA Canadian Branch" highlight />
              <DetailRow label="Institution Number" value="0328" />
              <DetailRow label="Transit Number" value="20012" />
              <DetailRow label="Account Type" value="Checking" />
              <DetailRow label="Account Number" value="3013202962" />
              <DetailRow label="Beneficiary Name" value="Rameez Taj" subValue="Official Representative" />
            </div>
          </motion.div>

          {/* UK & Europe */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#8A302B] text-white rounded-3xl p-8 md:p-10 shadow-xl flex flex-col h-full"
          >
            <h3 className="text-2xl font-bold mb-8 border-b border-white/20 pb-4">
              UK & European Donors
            </h3>
            <div className="space-y-4 flex-grow text-[15px]">
              <DetailRow label="Bank Name" value="Citibank" highlight />
              <DetailRow label="Sort Code" value="185008" />
              <DetailRow label="Account Number" value="56255884" />
              <DetailRow label="IBAN" value="GB25CITI18500856255884" />
              <DetailRow label="BIC" value="CITIGB2L" />
              <DetailRow label="Beneficiary Name" value="Rameez Taj" subValue="Official Representative" />
            </div>
          </motion.div>

          {/* USA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#8A302B] text-white rounded-3xl p-8 md:p-10 shadow-xl flex flex-col h-full"
          >
            <h3 className="text-2xl font-bold mb-8 border-b border-white/20 pb-4">
              US Donors
            </h3>
            <div className="space-y-4 flex-grow text-[15px]">
              <DetailRow label="Bank Name" value="Citibank" highlight />
              <DetailRow label="Routing (ABA)" value="031100209" />
              <DetailRow label="Account Number" value="70582690002604429" />
              <DetailRow label="Account Type" value="Checking" />
              <DetailRow label="SWIFT Code" value="CITIUS33" />
              <DetailRow label="Beneficiary Name" value="Rameez Taj" subValue="Official Representative" />
            </div>
          </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
