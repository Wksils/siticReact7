import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.scss'
import Page1 from './pages/page1/page1'
import Footer from './components/footer/footer'

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' index element={<Page1/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}
