import { User } from 'lucide-react'
import type { Candidato } from '../types'

interface CardCandidatoProps {
  candidato: Candidato | null
  numeroCompleto: boolean
}

export default function CardCandidato({ candidato, numeroCompleto }: CardCandidatoProps) {
  // Número ainda sendo digitado
  if (!numeroCompleto) {
    return (
      <div className="bg-gray-100 border-2 border-gray-300 rounded-lg p-4 w-full min-h-32 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Aguardando número...</p>
      </div>
    )
  }

  // Número inválido (candidato não encontrado)
  if (!candidato) {
    return (
      <div className="bg-red-50 border-2 border-red-400 rounded-lg p-4 w-full min-h-32 flex flex-col items-center justify-center gap-2">
        <p className="text-red-600 font-bold text-lg">NÚMERO INVÁLIDO</p>
        <p className="text-red-400 text-sm">Candidato não encontrado</p>
        <p className="text-gray-500 text-xs">Pressione CORRIGE para tentar novamente</p>
      </div>
    )
  }

  // Candidato encontrado
  return (
    <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-4 w-full flex items-center gap-4">
      {/* Foto */}
      {candidato.foto ? (
        <img
          src={candidato.foto}
          alt={candidato.nome}
          className="w-20 h-20 rounded-full object-cover border-2 border-blue-400"
        />
      ) : (
        <div className="w-16 h-16 rounded bg-gray-100 border border-urna-border flex items-center justify-center">
          <User size={24} className="text-gray-400" />
        </div>
      )}

      {/* Informações */}
      <div className="flex flex-col gap-1">
        <p className="text-xs text-blue-500 font-semibold uppercase tracking-wide">
          {candidato.cargo}
        </p>
        <p className="text-gray-900 font-bold text-lg leading-tight">
          {candidato.nome}
        </p>
        <p className="text-gray-500 text-sm">{candidato.partido}</p>
        <p className="text-blue-700 font-bold text-xl mt-1">
          Nº {candidato.numero}
        </p>
      </div>
    </div>
  )
}