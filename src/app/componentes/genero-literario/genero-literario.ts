import { Component, input } from '@angular/core';
import { Livro } from '../livro/livro';
import { GeneroLiterarioProps } from '../livro/livro.type';

@Component({
  selector: 'app-genero-literario',
  imports: [Livro],
  templateUrl: './genero-literario.html',
  styleUrl: './genero-literario.css',
})
export class GeneroLiterario {
  genero = input.required<GeneroLiterarioProps>();
}
