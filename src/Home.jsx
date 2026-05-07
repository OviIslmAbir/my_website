import React from 'react';
import Hero from './Components/Hero/Hero';
import Expertise from './Components/Expertise/Expertise';
import AboutMe from './Components/AboutMe/AboutMe';
import ContactSection from './Components/Contact/Contact';
import PlaygroundEnding from './Components/Footer/Footer';
import WorkSection from './Components/Work/Work';



const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <AboutMe> </AboutMe>
            <Expertise></Expertise>
            <WorkSection></WorkSection>
            <ContactSection></ContactSection>
            <PlaygroundEnding></PlaygroundEnding>
        </div>
    );
};

export default Home;