import { request } from './api'

const BASE = 'https://pokeapi.co/api/v2'

// ===== Types dasar dari PokeAPI (dipilih yg kita pakai) =====
export type PokeListItem = { name: string; url: string }
export type PokeListResponse = { results: PokeListItem[]; next: string | null }
export type Pokemon = {
  id: number
  name: string
  sprites: any
  types: { slot: number; type: { name: string; url: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
}
export type Species = {
  id: number
  name: string
  flavor_text_entries: { flavor_text: string; language: { name: string }; version?: { name: string } }[]
  evolution_chain: { url: string }
}
export type EvolutionChain = {
  id: number
  chain: {
    species: { name: string; url: string }
    evolves_to: EvolutionChain['chain'][]
  }
}

// ===== Helpers =====
export function getIdFromUrl(url: string): number {
  // contoh: https://pokeapi.co/api/v2/pokemon/25/  -> 25
  const parts = url.split('/').filter(Boolean)
  return Number(parts[parts.length - 1])
}

export function getSprite(idOrName: string | number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idOrName}.png`
}

// ===== Endpoints utama =====
export async function fetchPokemonList(offset = 0, limit = 24) {
  return request<PokeListResponse>(`${BASE}/pokemon?offset=${offset}&limit=${limit}`)
}

export async function fetchPokemon(nameOrId: string | number) {
  return request<Pokemon>(`${BASE}/pokemon/${nameOrId}`)
}

export async function fetchSpecies(nameOrId: string | number) {
  return request<Species>(`${BASE}/pokemon-species/${nameOrId}`)
}

export async function fetchEvolutionChainByUrl(url: string) {
  return request<EvolutionChain>(url)
}

export async function fetchEvolutionChain(nameOrId: string | number) {
  // species -> evolution_chain.url -> chain
  const sp = await fetchSpecies(nameOrId)
  return fetchEvolutionChainByUrl(sp.evolution_chain.url)
}

// ===== Util ekstraksi ringkas untuk UI =====
export function pickEnglishDexEntry(species: Species): string | undefined {
  const entry = species.flavor_text_entries.find(e => e.language?.name === 'en')
  return entry?.flavor_text?.replace(/\s+/g, ' ').trim()
}
