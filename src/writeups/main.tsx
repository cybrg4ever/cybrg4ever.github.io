import React from 'react'
import {createRoot} from 'react-dom/client'
import Writeups from './Writeups'
import '../index.css'
import './typography.css'
createRoot(document.getElementById('root')!).render(<React.StrictMode><Writeups/></React.StrictMode>)
