import { Injectable } from '@angular/core';

export interface Item {
  nome: string;
  concluido: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class Itens {
  itens: Item[] = [];
//lista de itens
  constructor() { 
    this.carregar();
  }

  carregar() { //carrega lista de itens do localstorage
    const salvo = localStorage.getItem('itens');
    if (salvo) {
      this.itens = JSON.parse(salvo);
    } else { //se não tiver itens salvos, cria uma lista padrão
      this.itens = [
        { nome: 'Garrafa PET', concluido: false },
        { nome: 'Caixa de papelão', concluido: false },
        { nome: 'Pilhas usadas', concluido: false },
      ];
    }
  }
//salva lista de itens no localstorage
  salvar() { 
    localStorage.setItem('itens', JSON.stringify(this.itens));
  }

  adicionar(nome: string) { //adiciona item na lista
    this.itens.push({ nome, concluido: false });
    this.salvar();
  }

  alternar(posicao: number) {
    this.itens[posicao].concluido = !this.itens[posicao].concluido;
    this.salvar();
  }

  remover(posicao: number) { //remover item da lista
    this.itens.splice(posicao, 1);
    this.salvar();
  }
}