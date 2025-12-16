import { Container } from "lucide-react"

const Navbar = () => {
  return (
    <div className="p-4 flex justify-center md:justify-between">
        <a href="" className="flex items-center gap-2 font-bold text-3xl">
            <Container className="m-r-2"/>
            CKAN
            <span className="text-accent">DEV</span>
        </a>
        <ul className="hidden md:flex space-x-4">
          <li className="btn btn-sm btn-ghost"><a href="#hero">Accueil</a></li>
          <li className="btn btn-sm btn-ghost"><a href="#about">A Propos</a></li>
          <li className="btn btn-sm btn-ghost"><a href="#exp">Mes Experiences</a></li>
          <li className="btn btn-sm btn-ghost"><a href="#projects">Mes Projets</a></li>
        </ul> 
    </div>
  )
}

export default Navbar