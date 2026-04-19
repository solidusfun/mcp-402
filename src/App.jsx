import SolidusWalletProvider from './components/WalletProvider'
import GridBackground from './components/GridBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DemoConsole from './components/DemoConsole'
import Features from './components/Features'
import Banner from './components/Banner'
import HowItWorks from './components/HowItWorks'
import Stats from './components/Stats'
import Footer from './components/Footer'

export default function App() {
  return (
    <SolidusWalletProvider>
      <GridBackground />
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <DemoConsole />
          <Features />
          <Banner />
          <HowItWorks />
          <Stats />
        </main>
        <Footer />
      </div>
    </SolidusWalletProvider>
  )
}
