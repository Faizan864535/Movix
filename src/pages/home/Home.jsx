import React from 'react'
import HeroBanner from './heroBanner/HeroBanner'
import Header from '../../components/header/header'
import Footer from '../../components/footer/footer'
import Trending from './trending/trending'
import Popular from '../../components/popular/Popular'
import TopRated from './topRated/TopRated'
import { useSelector } from 'react-redux'

const Home = () => {
   const isUrlReady = !!URL.poster
   
  return (
    <div className='homePage'>
      <Header />
      <HeroBanner />
      <Trending />
      <Popular />
      <TopRated />
      <Footer />
    </div>
  )
}

export default Home
