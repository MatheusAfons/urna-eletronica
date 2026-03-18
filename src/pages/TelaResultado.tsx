import React from 'react'
import type { Cargo } from '../types'
import { candidatos } from '../data/candidatos'
import { BarChart2, RotateCcw } from 'lucide-react'

interface VotoRegistrado {
  cargo: Cargo
  candidatoNumero: string | null
}

interface TelaResultadoProps {
  votos: VotoRegistrado[]
  onReiniciar: () => void
}

export default function TelaResultado({ votos, onReiniciar }: TelaResultadoProps) {
  const cargos: Cargo[] = ['Presidente', 'Governador', 'Vereador']

  const calcularResultado = (cargo: Cargo) => {
    const votosDoCargo = votos.filter((v) => v.cargo === cargo)
    const total = votosDoCargo.length

    const candidatosDoCargo = candidatos.filter((c) => c.cargo === cargo)

    const resultado = candidatosDoCargo.map((candidato) => {
      const quantidade = votosDoCargo.filter(
        (v) => v.candidatoNumero === candidato.numero
      ).length
      const porcentagem = total > 0 ? ((quantidade / total) * 100).toFixed(1) : '0'
      return { candidato, quantidade, porcentagem }
    })

    const brancos = votosDoCargo.filter((v) => v.candidatoNumero === null).length
    const porcentagemBranco = total > 0 ? ((brancos / total) * 100).toFixed(1) : '0'

    return { resultado, brancos, porcentagemBranco, total }
  }

  return (
    <div className="min-h-screen bg-urna-bg p-6 flex flex-col items-center gap-6">

      {/* Header */}
      <div className="flex items-center gap-2 w-full max-w-lg border-b border-urna-border pb-4">
        <BarChart2 size={20} className="text-urna-accent" />
        <h1 className="text-urna-text font-bold text-sm uppercase tracking-widest">
          Resultado da Votação
        </h1>
      </div>

      {/* Cards por cargo */}
      {cargos.map((cargo) => {
        const { resultado, brancos, porcentagemBranco, total } = calcularResultado(cargo)

        return (
          <div key={cargo} className="bg-white border border-urna-border rounded w-full max-w-lg p-5">

            {/* Título do cargo */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
              <h2 className="text-urna-text font-bold text-sm uppercase tracking-widest font-mono">
                {cargo}
              </h2>
              <span className="text-gray-400 font-mono text-xs">
                {total} voto{total !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {/* Candidatos */}
              {resultado.map(({ candidato, quantidade, porcentagem }) => (
                <div key={candidato.numero} className="flex items-center gap-3">
                  {candidato.foto && (
                    <img
                      src={candidato.foto}
                      alt={candidato.nome}
                      className="w-10 h-10 rounded object-cover border border-urna-border grayscale"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-urna-text font-semibold text-sm">
                        {candidato.nome}
                      </span>
                      <span className="text-urna-accent font-mono font-bold text-sm">
                        {porcentagem}%
                        <span className="text-gray-400 font-normal ml-1">
                          ({quantidade})
                        </span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-urna-accent h-1.5 rounded-full transition-all"
                        style={{ width: `${porcentagem}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}

              {/* Votos em branco */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-gray-100 border border-urna-border flex items-center justify-center">
                  <span className="text-gray-400 font-mono text-xs">—</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400 font-mono text-sm">Branco</span>
                    <span className="text-gray-400 font-mono text-sm">
                      {porcentagemBranco}%
                      <span className="ml-1">({brancos})</span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="bg-gray-300 h-1.5 rounded-full transition-all"
                      style={{ width: `${porcentagemBranco}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* Botão reiniciar */}
      <button
        onClick={onReiniciar}
        className="flex items-center gap-2 bg-white hover:bg-gray-50 active:scale-95 text-urna-accent font-mono font-bold py-3 px-8 rounded border border-urna-accent transition-all text-sm uppercase tracking-wide"
      >
        <RotateCcw size={14} />
        Reiniciar Votação
      </button>
    </div>
  )
}