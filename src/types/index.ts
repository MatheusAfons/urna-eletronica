export type Cargo = 'Presidente' | 'Governador' | 'Vereador'

export interface Candidato {
  numero: string
  nome: string
  partido: string
  cargo: Cargo
  foto?: string // URL da foto (opcional)
}

export interface Voto {
  candidatoNumero: string | null // null = voto em branco
  cargo: Cargo
}

export interface ResultadoCargo {
  cargo: Cargo
  votos: {
    candidato: Candidato | null // null = branco
    quantidade: number
  }[]
  totalVotos: number
}