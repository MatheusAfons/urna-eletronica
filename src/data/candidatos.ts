import type { Candidato, Cargo } from '../types'

export const candidatos: Candidato[] = [
  // Presidentes
  {
    numero: '13',
    nome: 'Ana Silva',
    partido: 'Partido da Esperança - PE',
    cargo: 'Presidente',
    foto: 'https://i.pravatar.cc/150?img=47',
  },
  {
    numero: '22',
    nome: 'Carlos Mendes',
    partido: 'Partido da Renovação - PR',
    cargo: 'Presidente',
    foto: 'https://i.pravatar.cc/150?img=12',
  },
  {
    numero: '45',
    nome: 'Roberto Alves',
    partido: 'Partido Liberal Democrata - PLD',
    cargo: 'Presidente',
    foto: 'https://i.pravatar.cc/150?img=33',
  },

  // Governadores
  {
    numero: '15',
    nome: 'Fernanda Costa',
    partido: 'Partido da Esperança - PE',
    cargo: 'Governador',
    foto: 'https://i.pravatar.cc/150?img=44',
  },
  {
    numero: '20',
    nome: 'Marcos Oliveira',
    partido: 'Partido da Renovação - PR',
    cargo: 'Governador',
    foto: 'https://i.pravatar.cc/150?img=15',
  },

  // Vereadores
  {
    numero: '1001',
    nome: 'Juliana Pereira',
    partido: 'Partido da Esperança - PE',
    cargo: 'Vereador',
    foto: 'https://i.pravatar.cc/150?img=49',
  },
  {
    numero: '2005',
    nome: 'Diego Santos',
    partido: 'Partido Liberal Democrata - PLD',
    cargo: 'Vereador',
    foto: 'https://i.pravatar.cc/150?img=18',
  },
  {
    numero: '3010',
    nome: 'Patricia Lima',
    partido: 'Partido da Renovação - PR',
    cargo: 'Vereador',
    foto: 'https://i.pravatar.cc/150?img=45',
  },
]

// Função auxiliar para buscar candidato pelo número e cargo
export const buscarCandidato = (
  numero: string,
  cargo: Cargo
): Candidato | null => {
  return candidatos.find(
    (c) => c.numero === numero && c.cargo === cargo
  ) ?? null
}