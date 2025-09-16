import './App.css'
import StandingCat from './assets/images/standing-cat.jpg';
import DuckCat from './assets/images/duck-cat.jpg'
import RibbonCat from './assets/images/ribbon-cat.jpg'
import { Link, Route, Routes } from 'react-router-dom';
import Projects from './page/project';
import AboutCard from './page/aboutCard';
function App() {

  return (
    <>
          <div className="min-h-screen w-full bg-white-100 p-0 relative justify-center align-center 
                            bg-gradient-to-b 
                            from-sky-50 to-sky-100">
              <nav className="p-4 bg-gray-800 text-white shadow flex">
                  <div className="flex items-center space-x-4">
                          <h1 className="text-2xl font-bold">Portfolio</h1>
                  </div>             
                  <ul className="flex gap-6 p-4 text-xl">
                      <li><a href="#about-me" className="hover:text-sky-500">About</a></li>
                      <li><a href="#hero" className="hover:text-sky-500">Projects</a></li>
                      <li><a href="#contact-me" className="hover:text-sky-500">Contact</a></li>
                  </ul>
              </nav>
              <Routes>
                  <Route path="/" element={
                       <div className="flex flex-col gap-y-4">
                          <section id="hero" className="bg-white-400 text-dark text-center flex flex-col gap-y-2">
                              <div className="flex self-center w-full justify-around my-4">
                                  <div className="justify-center flex flex-col gap-4">
                                      <div>
                                          <h1 className="text-9xl font-extrabold font-sans">Hi, I'm Shuck!</h1>
                                          <p className="text-4xl mt-2">A passionate developer and cat lover.</p>
                                      </div>
                                      <Link to="/projects" className="bg-blue-500 text-white px-3 py-2 hover:bg-blue-600 
                                                 transition w-75 self-center font-body rounded-lg">
                                          Click Me
                                      </Link>
                                  </div>

                                  <img src={DuckCat} alt="duck cat" className="rounded-[150px] border-4 border-white shadow-lg object-cover w-90 h-120" />
                              </div>
                          </section>
                          <section id="about-me" className="content-center self-center">
                              <AboutCard title="About Me">
                                  <p>
                                      Hey, I’m Sha! I love coding chatbots, designing clean UIs, and
                                      binging sci-fi shows.
                                  </p>
                                  <p>
                                      When I’m not building stuff, you’ll catch me playing with Tailwind or
                                      trying new coffee recipes.
                                  </p>
                              </AboutCard>

                              <AboutCard title="Hobbies">
                                  <ul className="list-disc pl-5">
                                      <li>Building side projects</li>
                                      <li>Exploring cafés</li>
                                      <li>Gaming</li>
                                  </ul>
                              </AboutCard>
                          </section>
                          <section id="contact-me" className="text-center flex flex-col gap-2">
                              <h2 className="text-5xl font-bold">Contact Me</h2>
                              <div>
                                  <img src={RibbonCat} alt="ribbon cat" className="h-100 w-100" />
                                  <div className="grid grid-cols-3 card bg-white-50 text-black border">
                                      <p>Email: sharconstantino06@gmail.com</p>
                                      <p>Phone: +63 927 123 4567</p>
                                      <p>Address: 123 Main St, City, Country</p>
                                  </div>
                              </div>

                          </section>
                          Routes</div>
                  }/>
                  <Route path="/projects" element={<Projects />} />
              </Routes>
             
            
          </div>
    </>
  )
}

export default App
