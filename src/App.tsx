import './App.css'
import StandingCat from './assets/images/standing-cat.jpg';
import DuckCat from './assets/images/duck-cat.jpg'
function App() {

  return (
    <>
          <div className="min-h-screen w-full bg-white-100 p-0 relative justify-center align-center 
                            bg-gradient-to-b 
                            from-sky-50 to-sky-100">
              <nav className="p-4 bg-gray-800 text-white shadow">
                  <div className="flex items-center space-x-4">
                          <h1 className="text-2xl font-bold">Portfolio</h1>
                  </div>             
              </nav>
              <div className="flex flex-col gap-y-4">  <section id="hero" className="bg-white-400 text-dark text-center flex flex-col gap-y-2">
                  <div className="flex self-center w-full justify-around my-4">
                      <div className="justify-center flex flex-col gap-4">
                          <div>
                              <h1 className="text-9xl font-extrabold font-sans">Hi, I'm Shuck!</h1>
                              <p className="text-4xl mt-2">A passionate developer and cat lover.</p>
                          </div>                         
                          <button className="bg-blue-500 text-white px-3 py-2 hover:bg-blue-600 
                                             transition w-75 self-center font-body rounded-lg">
                              Click Me
                          </button>
                      </div>
                      
                      <img src={DuckCat} alt="duck cat" className="rounded-[150px] border-4 border-white shadow-lg object-cover w-90 h-120"/>                     
                  </div>                  
              </section>
                  <section id="about-me" className="text-center">
                      <h2 className="text-xl font-bold">About Me</h2>
                      <p>This is a sample portfolio website built with React and Tailwind CSS.</p>
                  </section>
                  <section id="contact-me" className="text-center flex gap-2 flex-col">
                      <h2 className="text-xl font-bold">Contact Me</h2>
                      <div className="grid grid-cols-3 card bg-white-50 text-black border">
                          <p>Email: sharconstantino06@gmail.com</p>
                          <p>Phone: +63 927 123 4567</p>
                          <p>Address: 123 Main St, City, Country</p>
                      </div>
                  </section>
              </div>
            
          </div>
    </>
  )
}

export default App
