import React from 'react';
import './Home.css';

const Home = () => {
    return(
        <div className='container'>
            <div className='mission-body'>
                <img src='https://sayegorgor.github.io/teacozy/photos/background.jpg' />
                <div className='mission-banner'>
                    <h2>Our Mission</h2>
                    <h4>Handpicked, Artisanally Curated, Free Range, Sustainable
                        , Small Batch, Fair Trade, Organic Tea
                    </h4>
                </div>
            </div>
            <div className='totm-body'>
                <div className='totm-text'>
                    <h2>Tea of the Month</h2>
                    <h4>What's Steeping at The Tea Cozy?</h4>
                </div>
                <div className='totm-photos'>
                    <div className='row-1'>
                        <div className='totm-card'>
                            <img src='https://sayegorgor.github.io/teacozy/photos/berryblitz.jpg' />
                            <h4>Fall Berry Blitz Tea</h4>
                        </div>
                        <div className='totm-card'>
                            <img src='https://sayegorgor.github.io/teacozy/photos/spiced-rum.jpg' />
                            <h4>Spiced Rum Tea</h4>
                        </div>
                        <div className='totm-card end'>
                            <img src='https://sayegorgor.github.io/teacozy/photos/donut.jpg' />
                            <h4>Seasonal Donuts</h4>
                        </div>
                    </div>
                    <div className='row-2'>
                        <div className='totm-card'>
                            <img src='https://sayegorgor.github.io/teacozy/photos/myrtle-ave.jpg' />
                            <h4>Myrtle Ave Tea</h4>
                        </div>
                        <div className='totm-card end'>
                            <img src='https://sayegorgor.github.io/teacozy/photos/bedford-bizarre.jpg' />
                            <h4>Bedford Bizarre Tea</h4>
                        </div>
                    </div>
                </div>
            </div>
            <div className='locations-body'>
                <img src='https://sayegorgor.github.io/teacozy/photos/locations-background.jpg' />
                <div className = 'locations'>
                    <h2>Locations</h2>
                    <div className='locations-list'>
                        <div className='location-card location-1'>
                            <h3>Downtown</h3>
                            <h4>384 West 4th St</h4>
                            <h4>Suite 108</h4>
                            <h4>Portland, Maine</h4>
                        </div>
                        <div className='location-card location-2'>
                            <h3>East Bayside</h3>
                            <h4>3433 Phisherman's Avenue</h4>
                            <h4>(Northwest Corner)</h4>
                            <h4>Portland, Maine</h4>
                        </div>
                        <div className='location-card location-3'>
                            <h3>Oakdale</h3>
                            <h4>515 Crescent Avenue</h4>
                            <h4>Second Floor</h4>
                            <h4>Portland, Maine</h4>
                        </div>
                    </div>
                </div>
            </div>
            <div className='contact-body'>
                <h2>The Tea Cozy</h2>
                <h5>contact@theteacozy.com</h5>
                <h5>917-555-8904</h5>
            </div>
            <footer>
                <h5>copyright The Tea Cozy 2017</h5>
            </footer>
        </div>
    );
}

export default Home;