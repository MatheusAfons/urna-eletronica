import { useState } from 'react'
import type { Cargo, Candidato } from '../types'
import { buscarCandidato } from '../data/candidatos'
import Display from '../components/Display'
import Teclado from '../components/Teclado'
import CardCandidato from '../components/CardCandidato'
import Confirmacao from '../components/Confirmacao'
import TelaResultado from './TelaResultado'
import { Vote } from 'lucide-react'

const CARGOS: { cargo: Cargo; digitos: number }[] = [
  { cargo: 'Presidente', digitos: 2 },
  { cargo: 'Governador', digitos: 2 },
  { cargo: 'Vereador', digitos: 4 },
]

interface VotoRegistrado {
  cargo: Cargo
  candidatoNumero: string | null
}

export default function TelaVotacao() {
  const [cargoIndex, setCargoIndex] = useState(0)
  const [numeroDigitado, setNumeroDigitado] = useState('')
  const [votosRegistrados, setVotosRegistrados] = useState<VotoRegistrado[]>([])
  const [telaAtual, setTelaAtual] = useState<'votacao' | 'confirmacao' | 'resultado'>('votacao')
  const [ultimoVoto, setUltimoVoto] = useState<Candidato | null | undefined>(undefined)

  const cargoAtual = CARGOS[cargoIndex]
  const numeroCompleto = numeroDigitado.length === cargoAtual?.digitos
  const candidatoEncontrado = numeroCompleto
    ? buscarCandidato(numeroDigitado, cargoAtual.cargo)
    : null

  const handleDigito = (digito: string) => {
    if (numeroDigitado.length < cargoAtual.digitos) {
      setNumeroDigitado((prev) => prev + digito)
    }
  }

  const handleCorrigir = () => setNumeroDigitado('')

  const handleBranco = () => {
    setUltimoVoto(null)
    setVotosRegistrados((prev) => [
      ...prev,
      { cargo: cargoAtual.cargo, candidatoNumero: null },
    ])
    setTelaAtual('confirmacao')
  }

  const handleConfirmar = () => {
    if (!numeroCompleto) return
    setUltimoVoto(candidatoEncontrado)
    setVotosRegistrados((prev) => [
      ...prev,
      {
        cargo: cargoAtual.cargo,
        candidatoNumero: candidatoEncontrado?.numero ?? null,
      },
    ])
    setTelaAtual('confirmacao')
  }

  const handleProximo = () => {
    const proximoIndex = cargoIndex + 1
    if (proximoIndex >= CARGOS.length) {
      setTelaAtual('resultado')
    } else {
      setCargoIndex(proximoIndex)
      setNumeroDigitado('')
      setTelaAtual('votacao')
    }
  }

  const handleReiniciar = () => {
    setCargoIndex(0)
    setNumeroDigitado('')
    setVotosRegistrados([])
    setTelaAtual('votacao')
    setUltimoVoto(undefined)
  }

  // Tela de resultado
  if (telaAtual === 'resultado') {
    return (
      <TelaResultado
        votos={votosRegistrados}
        onReiniciar={handleReiniciar}
      />
    )
  }

  // Tela de confirmação
  if (telaAtual === 'confirmacao') {
    return (
      <div className="min-h-screen bg-urna-bg flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Confirmacao candidato={ultimoVoto ?? null} onVoltar={handleProximo} />
        </div>
      </div>
    )
  }

  // Tela de votação
  return (
    <div className="min-h-screen bg-urna-bg flex items-center justify-center p-6">
      <div className="bg-urna-panel rounded-lg shadow-md w-full max-w-sm p-6 flex flex-col gap-4 border border-urna-border">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-urna-border pb-3">
          <div className="flex items-center gap-2">
            <Vote size={18} className="text-urna-accent" />
            <h1 className="text-urna-text font-bold text-sm uppercase tracking-widest">
              Urna Eletrônica
            </h1>
          </div>
          <span className="text-gray-400 font-mono text-xs">
            {cargoIndex + 1}/{CARGOS.length}
          </span>
        </div>

        {/* Display */}
        <Display
          cargo={cargoAtual.cargo}
          numeroDigitado={numeroDigitado}
          digitosEsperados={cargoAtual.digitos}
        />

        {/* Card Candidato */}
        <CardCandidato
          candidato={candidatoEncontrado}
          numeroCompleto={numeroCompleto}
        />

        {/* Teclado */}
        <Teclado
          onDigito={handleDigito}
          onCorrigir={handleCorrigir}
          onBranco={handleBranco}
          onConfirmar={handleConfirmar}
          confirmarHabilitado={numeroCompleto}
        />
      </div>
    </div>
  )
}