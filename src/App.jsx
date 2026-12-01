import { Competencias } from './components/Competencias'
import { Contato } from './components/Contato'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projetos } from './components/Projetos'
import { Sobre } from './components/Sobre'

function App() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Projetos />
        <Sobre />
        <Competencias />
      </main>
      <Contato />
    </>
  )
}

export default App
