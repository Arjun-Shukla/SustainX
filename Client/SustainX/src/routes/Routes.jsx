import { createBrowserRouter } from 'react-router-dom'
import Hero from '../components/hero'
import Servicebar from '../components/service-bar'
import NetworkStats from '../components/NetworkStats'
import Achievements from '../components/achievements'
import Teams from '../pages/teams'

const Router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <Hero />
        <Servicebar />
        <NetworkStats />
        <Achievements />
      </>
    )
  },
  {
    path: '/teams',
    element: <Teams />
  }
])

export default Router;