import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.scss'
import Page1 from './components/page1/section1/Section1.jsx'

export default function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' index element={<Page1/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}
