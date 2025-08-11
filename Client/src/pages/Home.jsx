import React from "react";
import Banner from "../components/Banner";
import Features from "../components/Features";
import EventTypes from "../components/EventTypes";
import Gallery from "../components/Gallery";
import NewsLetter from "../components/NewsLetter";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
          <Features></Features>
          <EventTypes></EventTypes>
          <Gallery></Gallery>
          <NewsLetter></NewsLetter>
    </div>
  );
};

export default Home;
