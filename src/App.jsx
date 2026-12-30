import { useEffect, useState } from 'react'
import { industries } from './data/industries.js'
import DemoBar from './components/DemoBar.jsx'
import Home from './pages/Home.jsx'
import Inbox from './pages/Inbox.jsx'
import Hotel from './industries/hotel/Hotel.jsx'
import School from './industries/school/School.jsx'
import College from './industries/college/College.jsx'
import Industrial from './industries/industrial/Industrial.jsx'
import ItCompany from './industries/it-company/ItCompany.jsx'
import Healthcare from './industries/healthcare/Healthcare.jsx'
import RealEstate from './industries/real-estate/RealEstate.jsx'
import Ecommerce from './industries/ecommerce/Ecommerce.jsx'
import Restaurant from './industries/restaurant/Restaurant.jsx'
import Fitness from './industries/fitness/Fitness.jsx'
import Automobile from './industries/automobile/Automobile.jsx'
import Travel from './industries/travel/Travel.jsx'
import Construction from './industries/construction/Construction.jsx'
import Finance from './industries/finance/Finance.jsx'
import DigitalAgency from './industries/digital-agency/DigitalAgency.jsx'

const pages = {
  hotel: Hotel, school: School, college: College, industrial: Industrial, 'it-company': ItCompany,
  healthcare: Healthcare, 'real-estate': RealEstate, ecommerce: Ecommerce, restaurant: Restaurant,
  fitness: Fitness, automobile: Automobile, travel: Travel, construction: Construction,
  finance: Finance, 'digital-agency': DigitalAgency,
}

// The address decides what shows: #hotel, #school ... #inbox, or a section of the home page.
// Hash links need no server rewrite rules, so the build runs on any host.
const read = () => location.hash.slice(1)

export default function App() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onHash = () => setRoute(read())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const demo = industries.find((i) => i.slug === route)
  useEffect(() => {
    document.title = demo ? `${demo.brand} demo` : 'CloudRTech industry demos'
    const section = !demo && route && document.getElementById(route)
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [route, demo])

  if (demo) {
    const Page = pages[demo.slug]
    return (
      <>
        <DemoBar demo={demo} />
        <Page key={demo.slug} />
      </>
    )
  }
  if (route === 'inbox') return <Inbox />
  return <Home />
}
