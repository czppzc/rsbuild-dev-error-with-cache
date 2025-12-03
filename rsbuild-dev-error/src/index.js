import React from 'react'
import { createRoot } from 'react-dom/client'
import { difference } from 'lodash-es'

import App from 'components/app'


console.log(difference([1], [2]))
createRoot(document.getElementById('root')).render(<App />)
