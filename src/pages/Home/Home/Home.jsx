import React from 'react';
import Banner from '../Banner/Banner';
import Overview from '../Overview/Overview';
import TourismAndGuide from '../TourismAndGuide/TourismAndGuide';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Overview></Overview>
            <TourismAndGuide></TourismAndGuide>
        </div>
    );
};

export default Home;