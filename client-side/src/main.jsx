import { createRoot } from 'react-dom/client'
import './index.css'

import {App} from './App.jsx'
import { About } from './About.jsx'
import { Recipes } from './Recipes.jsx'

import { BrowserRouter, Routes, Route } from 'react-router'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App />} />
      <Route path='/about' element={<About />}/>
      <Route path='/recipes' element={<Recipes />}/>
    </Routes>
  </BrowserRouter>,
)
