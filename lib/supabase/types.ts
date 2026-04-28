export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type FichaData = {
  vitals: {
    vida: { atual: number; max: number }
    energia: { atual: number; max: number }
    sanidade: { atual: number; max: number }
    vontadeAssassina: { atual: number; max: number }
    forcaDeVontade: { atual: number; max: number }
  }

  fisicos: {
    forca: number
    resistencia: number
    velocidade: number
    destreza: number
    inteligencia: number
  }

  negacao: {
    percentualAbsoluto: number
    interna: number
    externa: number
    titulo: string
    descricao: string
  }

  pericias: {
    medicina: number
    combate: number
    constituicao: number
    percepcao: number
    labia: number
    presenca: number
    latrocinio: number
    investigacao: number
    hacker: number
    mentalidade: number
    acrobatismo: number
    charme: number
    dominacao: number
    contraAtaque: number
    escutar: number
    mira: number
    precisao: number
    quimica: number
  }

  tributo?: {
    tipo: string
    titulo: string
    gatilho: string
    descricao: string
  }

  itens: {
    nome: string
    descricao?: string
  }[]

  anotacoes: string
}

export type Database = {
  public: {
    Tables: {
      fichas: {
        Row: {
          id: string
          user_id: string
          nome: string
          especie: string | null
          organizacao: string | null
          dimensao: string | null

          idade: number | null
          altura: string | null
          pontos_totais: number
          tipos_poder: string[]

          data: FichaData

          updated_at: string
          created_at: string
        }

        Insert: {
          id?: string
          user_id?: string
          nome: string
          especie?: string | null
          organizacao?: string | null
          dimensao?: string | null

          idade?: number | null
          altura?: string | null
          pontos_totais?: number
          tipos_poder?: string[]

          data: FichaData

          updated_at?: string
          created_at?: string
        }

        Update: {
          id?: string
          user_id?: string
          nome?: string
          especie?: string | null
          organizacao?: string | null
          dimensao?: string | null

          idade?: number | null
          altura?: string | null
          pontos_totais?: number
          tipos_poder?: string[]

          data?: FichaData

          updated_at?: string
          created_at?: string
        }

        Relationships: []
      }
    }

    Views: {
      [_ in never]: never
    }

    Functions: {
      [_ in never]: never
    }

    Enums: {
      [_ in never]: never
    }

    CompositeTypes: {
      [_ in never]: never
    }
  }
}