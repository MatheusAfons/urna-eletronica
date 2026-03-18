interface TecladoProps {
  onDigito: (digito: string) => void
  onCorrigir: () => void
  onBranco: () => void
  onConfirmar: () => void
  confirmarHabilitado: boolean
}

export default function Teclado({
  onDigito,
  onCorrigir,
  onBranco,
  onConfirmar,
  confirmarHabilitado,
}: TecladoProps) {
  const digitos = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Grid numérico */}
      <div className="grid grid-cols-3 gap-2">
        {digitos.map((d) => (
          <button
            key={d}
            onClick={() => onDigito(d)}
            className="bg-urna-panel hover:bg-urna-border active:scale-95 text-urna-text font-mono font-bold text-xl py-4 rounded border border-urna-border shadow-sm transition-all"
          >
            {d}
          </button>
        ))}
      </div>

      {/* Botões de ação */}
      <div className="grid grid-cols-3 gap-2 mt-1">
        <button
          onClick={onBranco}
          className="bg-white hover:bg-gray-100 active:scale-95 text-gray-500 font-mono font-bold py-3 rounded border border-urna-border shadow-sm transition-all text-xs uppercase tracking-wide"
        >
          Branco
        </button>

        <button
          onClick={onCorrigir}
          className="bg-white hover:bg-orange-50 active:scale-95 text-orange-500 font-mono font-bold py-3 rounded border border-orange-300 shadow-sm transition-all text-xs uppercase tracking-wide"
        >
          Corrige
        </button>

        <button
          onClick={onConfirmar}
          disabled={!confirmarHabilitado}
          className={`font-mono font-bold py-3 rounded border shadow-sm transition-all text-xs uppercase tracking-wide
            ${confirmarHabilitado
              ? 'bg-white hover:bg-green-50 active:scale-95 text-green-600 border-green-400'
              : 'bg-white text-gray-300 border-gray-200 cursor-not-allowed'
            }`}
        >
          Confirma
        </button>
      </div>
    </div>
  )
}