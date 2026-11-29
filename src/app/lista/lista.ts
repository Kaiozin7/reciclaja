import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Itens } from '../itens';
import { ItemLista } from '../item/item';

@Component({
  selector: 'app-lista',
  imports: [FormsModule, ItemLista],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  servico = inject(Itens);
  novoItem = '';

  get itens() {
    return this.servico.itens;
  }

    get reciclados() {
    return this.itens.filter((item) => item.concluido).length;
  }

  adicionar() { //essa função é chamada quando o usuário clica no botão de adicionar, e ela chama o método adicionar do serviço Itens, passando o nome do novo item
    if (this.novoItem.trim() === '') return;
    this.servico.adicionar(this.novoItem.trim());
    this.novoItem = '';
  }

  alternar(posicao: number) { //essa função é chamada quando o usuário clica no checkbox ou no span do item, e ela chama o método alternar do serviço Itens, passando a posição do item na lista
    this.servico.alternar(posicao);
  }

  remover(posicao: number) { //essa função é chamada quando o usuário clica no botão de remover, e ela chama o método remover do serviço Itens, passando a posição do item na lista
    this.servico.remover(posicao);
  }
}