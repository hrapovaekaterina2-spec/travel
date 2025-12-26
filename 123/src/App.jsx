import BackgroundCanvas from './components/BackgroundCanvas'
import Header from './components/Header'
import Audience from './components/Audience'
import Curriculum from './components/Curriculum'
import Features from './components/Features'
import Requirements from './components/Requirements'
import Schedule from './components/Schedule'
import Pricing from './components/Pricing'
import CallToAction from './components/CallToAction'

export default function App() {
  return (
    <>
      <BackgroundCanvas />
      <div className="container">
        <Header />
        <Audience />
        <Curriculum />
        <Features />
        <Requirements />
        <Schedule />
        <Pricing />
        <CallToAction />
      </div>
    </>
  )
}