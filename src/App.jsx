import React from 'react';
import Navbar from './Components/Navbar';
import Hero  from './Components/Hero'
import LogoCloud from './Components/LogoCloud'
import GrowthTheory from './Components/Growth';
import Proprietary from './Components/Proptrietary';
import InternalTeam from './Components/InternalTeam';
import OurTeam from './Components/ourTeam';
import ProprietaryEngine from './Components/ProprietaryEngine';
import FaqSection from './Components/FaqSection';
import CTA from './Components/CTA';
import Footer from './Components/Footer';

const App = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Hero></Hero>
            <LogoCloud></LogoCloud>
            <GrowthTheory></GrowthTheory>
            <Proprietary></Proprietary>
            <InternalTeam></InternalTeam>
            <OurTeam></OurTeam>
            <ProprietaryEngine></ProprietaryEngine>
            <FaqSection></FaqSection>
            <CTA></CTA>
            <Footer></Footer>

        </div>
    );
};

export default App;
