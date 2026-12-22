import {createRoot} from 'react-dom/client'
import {DarkModeProvider} from './contexts/DarkModeContext'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/fraunces/latin-500-italic.css'
import '@fontsource/dancing-script/latin-700.css'
import './index.css'
import App from './App'
createRoot(document.getElementById('root')!).render(<DarkModeProvider><App/></DarkModeProvider>)
