import React from 'react';
import Fade from 'react-reveal/Fade';

function Portfolio() {
  return (
    <div id='portfolio'>
      <div className='container portfolio-container'>
        <div className='row'>
          <div className='col-lg-12 col-12'>
            <div className=''>
              <h2 className='text-center portfolio-header block_title'>
                Portfolio
              </h2>
              <div className='className bg-2'>
                <Fade>
                  <div className='container text-center'>
                    <h3 className='portfolio-secondary-header'>Websites</h3>
                    <div className='row top-portfolio-section'>
                      <div className='col-lg-3 col-sm-6 col-12 image-wrapper'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>HCA Hospital</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo1' data-toggle='collapse'>
                              <img
                                src={require('./assets/tristar-new.png')}
                                className='app img-fluid'
                                alt='pic of tristar hospital'
                              />
                            </a>
                            <div id='demo1' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://tristarhealth.com/locations/tristar-centennial/'
                                  className='portfolio-link'
                                >
                                  <h5>Live Link</h5>
                                </a>{' '}
                              </div>
                              <p className='app-description'>
                                {' '}
                                A Nashville hospital website showing information
                                for potential visitors.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className='col-lg-3 col-sm-6 col-12'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>RCCU</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo2' data-toggle='collapse'>
                              <img
                                src={require('./assets/rccu-new.png')}
                                className='app img-fluid'
                                alt='pic of Google'
                              />
                            </a>
                            <div id='demo2' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://www.rccu.com/'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>Live Link</h5>
                                </a>{' '}
                              </div>
                              <p className='app-description'>
                                A website built for Rural Community Credit Union
                                that uses technologies such as squarespace,
                                javascript, css and more.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* <div className='col-lg-3 col-sm-6 col-12 image-wrapper'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>Band Website</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo3' data-toggle='collapse'>
                              <img
                                src={require('./assets/madgoodco-new.png')}
                                className='app img-fluid'
                                alt='pic of Maddie in Good Company'
                              />
                            </a>
                            <div id='demo3' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://www.maddieingoodcompany.com/'
                                  className='portfolio-link'
                                >
                                  <h5>Live Link</h5>
                                </a>{' '}
                                <a
                                  href='https://github.com/Gcriste/Maddie-in-Good-Company'
                                  className='portfolio-link'
                                >
                                  <h5>Github Link</h5>
                                </a>{' '}
                              </div>
                              <p className='app-description'>
                                {' '}
                                A band website for Maddie in Good Company -
                                local band from Nashville, TN.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>
                    <h3 className='portfolio-secondary-header'>Applications</h3>
                    <div className='row top-portfolio-section'>
                      <div className='col-lg-3 col-sm-6 col-12 image-wrapper'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>StarChart</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo7' data-toggle='collapse'>
                              <img
                                src={require('./assets/star-chart.png')}
                                className='app img-fluid'
                                alt='pic of starchart'
                              />
                            </a>
                            <div id='demo7' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://spotify-history-six.vercel.app/'
                                  className='portfolio-link'
                                >
                                  <h5>Live Link</h5>
                                </a>{' '}
                                <a
                                  href='https://github.com/Gcriste/spotify-history'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>GitHub Link</h5>
                                </a>
                              </div>
                              <p className='app-description'>
                                An application using the last fm api to show top
                                played songs and artists. Log in to customize
                                your own grid.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className='col-lg-3 col-sm-6 col-12 image-wrapper'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>Weather App</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo4' data-toggle='collapse'>
                              <img
                                src={require('./assets/weather-new.png')}
                                className='app img-fluid'
                                alt='pic of weather app'
                              />
                            </a>
                            <div id='demo4' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://mystifying-tereshkova-c85a7c.netlify.app/'
                                  className='portfolio-link'
                                >
                                  <h5>Live Link</h5>
                                </a>{' '}
                                <a
                                  href='https://github.com/Gcriste/weather-app'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>GitHub Link</h5>
                                </a>
                              </div>
                              <p className='app-description'>
                                {' '}
                                A weather app that displays weather patterns
                                based on a searched city. Uses technologies such
                                as Open Weather API, React, Javascript, CSS,
                                etc.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className='col-lg-3 col-sm-6 col-12'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>Tic-Tac-Toe</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo5' data-toggle='collapse'>
                              <img
                                src={require('./assets/tic-tac-toe-new.png')}
                                className='app img-fluid'
                                alt='pic of Google'
                              />
                            </a>
                            <div id='demo5' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://griffins-tic-tac-toe.netlify.app/'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>Live Link</h5>
                                </a>{' '}
                                <a
                                  href='https://github.com/Gcriste/Tic-tac-toe'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>Github Link</h5>
                                </a>{' '}
                              </div>
                              <p className='app-description'>
                                A simple tic tac toe game using React.js,
                                Material UI and typescript.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className='col-lg-3 col-sm-6 col-12 image-wrapper'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>Google Books</strong>
                            </h4>
                          </div>

                          <div className='card-body'>
                            <a href='#demo6' data-toggle='collapse'>
                              <img
                                src={require('./assets/google-books.png')}
                                className='app img-fluid'
                                alt='screenshot of Google Books application'
                              />
                            </a>

                            <div id='demo6' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://google-books-hc1y.vercel.app/'
                                  className='portfolio-link'
                                  target='_blank'
                                  rel='noopener noreferrer'
                                >
                                  <h5>Live Link</h5>
                                </a>{' '}
                                <a
                                  href='https://github.com/Gcriste/Google-books'
                                  className='portfolio-link'
                                  target='_blank'
                                  rel='noopener noreferrer'
                                >
                                  <h5>GitHub Link</h5>
                                </a>
                              </div>
                              <p className='app-description'>
                                A Google Books application that allows users to
                                search for books, view book details, save
                                favorites, and manage reviews. Built with React
                                and the Google Books API.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* <div className='col-lg-3 col-sm-6 col-12 image-wrapper'>
                        <div className='card well portfolio-card'>
                          <div className='card-header'>
                            <h4 className='text-center card-title'>
                              <strong>Math Whiz</strong>
                            </h4>
                          </div>
                          <div className='card-body'>
                            <a href='#demo7' data-toggle='collapse'>
                              <img
                                src={require('./assets/math-wiz-new.png')}
                                className='app img-fluid'
                                alt='pic of budget'
                              />
                            </a>
                            <div id='demo7' className='collapse'>
                              {' '}
                              <div className='link-container'>
                                <a
                                  href='https://math-whiz.herokuapp.com/'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>Live Link</h5>
                                </a>{' '}
                                <a
                                  href='https://github.com/Gcriste/Times-Tables'
                                  className='portfolio-link'
                                >
                                  {' '}
                                  <h5>GitHub Link </h5>
                                </a>
                              </div>
                              <p className='app-description'>
                                A simple app to help children work on their
                                addition, subtraction, multiplication and
                                division skills.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div> */}
                    </div>
                  </div>
                </Fade>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
