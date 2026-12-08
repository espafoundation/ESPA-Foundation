import EditableText from './EditableText';

interface AboutProps {
  variant?: 'primary' | 'light';
}

export default function About({ variant = 'light' }: AboutProps) {
  const isPrimary = variant === 'primary';

  return (
    <section
      id="about"
      className={`${
        isPrimary ? 'bg-[#004B36] text-white' : 'bg-white text-[#004B36]'
      } py-12 md:py-20 transition-colors duration-300`}
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-10 md:mb-14">
          <h1
            className={`font-display text-3xl md:text-5xl font-bold tracking-tight ${
              isPrimary ? 'text-white' : 'text-[#004B36]'
            }`}
          >
            <EditableText id="mission_title_new" defaultText="Our Mission" as="span" />
          </h1>
          <p
            className={`mt-4 text-lg md:text-xl font-normal max-w-2xl mx-auto ${
              isPrimary ? 'text-white/80' : 'text-[#004B36]/70'
            }`}
          >
            Expanding access to education in northern Pakistan while sustaining local livelihoods through traditional craftsmanship.
          </p>
        </div>

        <div
          className={`font-sans text-lg md:text-xl font-normal leading-relaxed text-justify flex flex-col gap-8 ${
            isPrimary ? 'text-white/80' : 'text-[#004B36]/80'
          }`}
        >
          <p>
            <EditableText
              id="mission_p1_new"
              defaultText="ESPA Foundation is committed to expanding access to quality education for children in underserved rural and mountainous communities, where limited employment opportunities and financial hardship often prevent families from sending their children to school. In many such communities, children are compelled to contribute to household income through daily wage labour, making education an unaffordable compromise for their families."
              as="span"
            />
          </p>
          <p>
            <EditableText
              id="mission_p2_new"
              defaultText="The Foundation addresses these barriers by providing partial and full educational scholarships to deserving children, enabling them to continue their education regardless of their financial circumstances."
              as="span"
            />
          </p>
          <p>
            <EditableText
              id="mission_p3_new"
              defaultText="Beyond scholarships, ESPA Foundation works to strengthen educational infrastructure in rural communities through book drives and partnerships with libraries and educational institutions. Collected books are used to establish and develop community libraries, creating accessible spaces where children can learn, read, and develop a lasting culture of education."
              as="span"
            />
          </p>
          <p>
            <EditableText
              id="mission_p4_new"
              defaultText="The Foundation also promotes the digital transformation of rural libraries by providing laptops equipped with its own Library Management Tool. This enables libraries to digitally catalogue and manage their collections, reducing dependence on paper-based record-keeping while improving accessibility and efficiency. By encouraging digital library management, ESPA Foundation also seeks to reduce unnecessary paper consumption and its associated environmental impact, particularly in ecologically sensitive mountainous regions."
              as="span"
            />
          </p>
          <p>
            <EditableText
              id="mission_p6_artisan"
              defaultText="Alongside direct donor contributions, ESPA Foundation has evolved its funding model to create lasting community self-reliance. Rather than relying solely on traditional donations, we partner with local craftspeople to curate and sell authentic traditional attire and goods, including handwoven robes, caps, leather-inlaid wallets, wool sweaters, and cultural decoratives. Through every sale, artisans are paid directly and fairly for their heritage craft, while a dedicated percentage of proceeds funds scholarships and community libraries."
              as="span"
            />
          </p>
          <p>
            <EditableText
              id="mission_p5_new"
              defaultText="Through these combined educational and artisan-empowerment initiatives, ESPA Foundation strives to remove financial, educational, and infrastructural barriers to learning and create sustainable opportunities for children and families across underserved communities."
              as="span"
            />
          </p>
        </div>
      </div>
    </section>
  );
}
