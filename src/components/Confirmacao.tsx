import type { Candidato } from '../types'
import { CheckCircle, Circle } from 'lucide-react'

interface ConfirmacaoProps {
  candidato: Candidato | null
  onVoltar: () => void
}

export default function Confirmacao({ candidato, onVoltar }: ConfirmacaoProps) {
  const ehBranco = candidato === null

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 bg-white rounded border border-urna-border w-full">

      {/* Ícone */}
      <div className={ehBranco ? 'text-gray-400' : 'text-green-500'}>
        {ehBranco
          ? <Circle size={56} strokeWidth={1.5} />
          : <CheckCircle size={56} strokeWidth={1.5} />
        }
      </div>

      {/* Mensagem */}
      <div className="text-center">
        <p className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-1">
          Voto Registrado
        </p>
        <h2 className="text-urna-text text-2xl font-bold">
          {ehBranco ? 'Voto em Branco' : candidato!.nome}
        </h2>
        {!ehBranco && (
          <>
            <p className="text-gray-400 text-sm font-mono mt-1">
              {candidato!.partido}
            </p>
            <p className="text-urna-accent font-mono font-bold text-base mt-1">
              Nº {candidato!.numero}
            </p>
          </>
        )}
      </div>

      {/* Botão */}
      <button
        onClick={onVoltar}
        className="bg-urna-accent hover:bg-blue-800 active:scale-95 text-white font-mono font-bold py-3 px-8 rounded border border-urna-accent transition-all text-sm uppercase tracking-wide"
      >
        Próximo Cargo →
      </button>
    </div>
  )
}