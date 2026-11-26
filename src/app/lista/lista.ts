import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista',
  imports: [FormsModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  itens: { nome: string; concluido: boolean }[] = [];
  novoItem = '';

  constructor() {
    const salvo = localStorage.getItem('itens');
    if (salvo) {
      this.itens = JSON.parse(salvo);
    } else {
      this.itens = [
        { nome: 'Garrafa PET', concluido: false },
        { nome: 'Caixa de papelão', concluido: false },
        { nome: 'Pilhas usadas', concluido: false },
      ];
    }
  }

  salvar() {
    localStorage.setItem('itens', JSON.stringify(this.itens));
  }

  adicionar() {
    if (this.novoItem.trim() === '') return;
    this.itens.push({ nome: this.novoItem.trim(), concluido: false });
    this.novoItem = '';
    this.salvar();
  }

  remover(posicao: number) {
    this.itens.splice(posicao, 1);
    this.salvar();
  }
}