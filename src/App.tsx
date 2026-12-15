import './App.css'
import AboutMe from './App/AboutMe'
import Projects from './App/Projects'
import SocialBlurbs from './App/SocialBlurbs'

function App() {
  return (
    <>
      <header className='header'>
        <h1>Tijmen Verhoef - Graphics Programmer</h1>
      </header>
      <main className='content'>
        <hr />
        <AboutMe />
        <hr />
        <Projects />
        <hr />
        <SocialBlurbs />
      </main>
    </>
  )
}

export default App
