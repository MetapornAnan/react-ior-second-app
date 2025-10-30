import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageA from './screen/PageA'
import PageB from './screen/PageB'
import PageC from './screen/PageC'

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PageA />} />
        <Route path='/metaporn/pageb' element={<PageB />} />
        <Route path='/pagec' element={<PageC />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}
