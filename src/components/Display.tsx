import type { Cargo } from '../types'

interface DisplayProps {
  cargo: Cargo
  numeroDigitado: string
  digitosEsperados: number
}

export default function Display({ cargo, numeroDigitado, digitosEsperados }: DisplayProps) {
  const slots = Array.from({ length: digitosEsperados }, (_, i) => ({
    valor: numeroDigitado[i] ?? null,
  }))

  return (
    <div className="bg-urna-display rounded p-4 w-full border border-urna-border">
      {/* Header do display */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-gray-400 text-xs font-mono uppercase tracking-widest">
          Tribunal Superior Eleitoral
        </p>
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      </div>

      {/* Cargo */}
      <p className="text-urna-accent font-mono text-sm font-bold uppercase tracking-widest mb-3 border-b border-gray-700 pb-2">
        {cargo}
      </p>

      {/* Slots numéricos */}
      <div className="flex gap-2 mb-3">
        {slots.map((slot, index) => (
          <div
            key={index}
            className="w-10 h-14 border border-gray-600 bg-black/20 flex items-center justify-center font-mono text-2xl font-bold text-white rounded-sm"
          >
            {slot.valor ?? <span className="text-gray-600 text-sm">_</span>}
          </div>
        ))}
      </div>

      <p className="text-gray-500 text-xs font-mono">
        Digite o número do candidato
      </p>
    </div>
  )
}