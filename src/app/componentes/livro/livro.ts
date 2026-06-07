import { Component, input } from '@angular/core';
import { LivroProps } from './livro.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-livro',
  imports: [CommonModule],
  templateUrl: './livro.html',
  styleUrl: './livro.css',
})
export class Livro {
  livro = input.required<LivroProps>();

  alternarFavorito() {
    this.livro().favorito = !this.livro().favorito;
  }

  ngOnInit() {
    console.log('aqui:', this.livro().genero);
  }
}
