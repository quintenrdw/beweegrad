import React from 'react';
import Hero from '../components/Hero';
import Product from '../components/Product';
import Benefits from '../components/Benefits';
import Mission from '../components/Mission';
import Blog from '../components/Blog';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Product />
      <Benefits />
      <Mission />
      <Blog />
    </>
  );
};

export default HomePage;