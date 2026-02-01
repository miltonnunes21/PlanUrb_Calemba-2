import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import Container from './components/layout/Container'
import Home from './components/pages/Home'
import Localizacao from './components/pages/Localizacao'
import Dashboard from './components/pages/Dashboard'
import NovaOcorrencia from './components/pages/NovaOcorrencia'
import Ocorrencias from './components/pages/Ocorrencias'
import Login from './components/pages/Login'


function App() {
  return (
    <Router>
      <Navbar />
      <Container customClass="min-height">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ocorrencias" element={<Ocorrencias />} />
          <Route path="/localizacao" element={<Localizacao />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/novaocorrencia" element={<NovaOcorrencia />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Container>
      <Footer />
    </Router>
  )
}

export default App