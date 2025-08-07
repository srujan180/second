import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Tog from './Tog'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tog/>
  </StrictMode>,
)
