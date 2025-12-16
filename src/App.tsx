import About from "./conponents/About"
import Experiences from "./conponents/experiences"
import Footer from "./conponents/Footer"
import Home from "./conponents/Home"
import Navbar from "./conponents/Navbar"
import Projects from "./conponents/Projects"

function App() {

  return (
    <div>
      <div className="p-5 md:px-[15%]">
        <Navbar />
        <Home />
      </div>
      <About />
      <div className="p-5 md:px-[15%]">
        <Experiences />
        <Projects />
      </div>
      <Footer />
    </div>
  )
}

export default App