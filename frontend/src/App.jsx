import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.scss'
import Page1 from './pages/page1/page1'
import Page2 from './pages/page2/page2'
import Page3 from './pages/page3/page3'
import Footer from './components/footer/footer'

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' index element={<Page1/>}/>
          <Route path='/Menu' element={<Page2/>}/>
          <Route path='/AboutUs' element={<Page3/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}
