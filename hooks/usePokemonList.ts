import { PokemonListItem, RawPokemonListResponse } from "@/types/pokemon";
import { useQuery } from "@tanstack/react-query";

const getImageUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

const getIdFromUrl = (url: string): number => {
  const parts = url.split("/").filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
};

async function fetchPokemonList(): Promise<PokemonListItem[]> {
  const res = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=151&offset=0",
  );
  const data: RawPokemonListResponse = await res.json();

  const details = await Promise.all(
    data.results.map(async (item) => {
      const id = getIdFromUrl(item.url);
      const detailRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
      const detail = await detailRes.json();
      return {
        id,
        name: item.name,
        imageUrl: getImageUrl(id),
        types: detail.types.map((t: any) => t.type.name),
      } as PokemonListItem;
    }),
  );

  return details;
}

export const usePokemonList = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["pokemon-list"],
    queryFn: fetchPokemonList,
  });

  return {
    pokemon: data ?? [],
    loading: isLoading,
    error: error ? "Failed to load Pokédex" : null,
  };
};
