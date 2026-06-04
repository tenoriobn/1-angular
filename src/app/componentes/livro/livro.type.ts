export interface LivroProps {
  titulo: string;
  autoria: string;
  favorito: boolean;
  genero: GeneroLiterarioProps;
  imagem: string;
}

export interface GeneroLiterarioProps {
  id: string;
  value: string;
  livros: LivroProps[];
}
