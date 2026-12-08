import React from 'react';
import Hero from '../components/Hero';
import EducationCrisisMap from '../components/EducationCrisisMap';
import Programs from '../components/Programs';
import Team from '../components/Team';
import GetInvolved from '../components/GetInvolved';
import FAQ from '../components/FAQ';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>ESPA Foundation | From Exclusion to Education</title>
        <meta name="description" content="ESPA Foundation bridges the gap in education through scholarships and community libraries." />
        <meta property="og:title" content="ESPA Foundation | From Exclusion to Education" />
        <meta property="og:description" content="ESPA Foundation bridges the gap in education through scholarships and community libraries." />
      </Helmet>
      <Hero />
      <div className="flex flex-col">
        <EducationCrisisMap />
        <Programs />
        <Team />
        <GetInvolved />
        <FAQ />
      </div>
    </>
  );
}
