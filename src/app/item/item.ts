import { Component, input, output } from '@angular/core';
import { Item } from '../itens';

@Component({
  selector: 'app-item',
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class ItemLista { //o componente ItemLista é responsável por exibir um item da lista, e também por emitir eventos quando o usuário interagir com o item (como alternar o status ou remover o item)
  item = input.required<Item>(); //o item é recebido como input do componente pai (Lista)
  alternou = output<void>(); //o mesmo que o removeu, porém para o evento de alternar o status do item (concluído ou não concluído)
  removeu = output<void>(); //é um evento que será emitido quando o usuário clicar no botão de remover, e será capturado pelo componente pai (Lista) para remover o item da lista
}