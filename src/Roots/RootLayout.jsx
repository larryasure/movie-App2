import Navbar from '../Components/Navbar'
import { Outlet, ScrollRestoration } from 'react-router-dom'

export default function RootLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <ScrollRestoration/>

    </>
  )
}
