import { Component } from '@angular/core';
import { Filho } from '../filho/filho';

@Component({
  selector: 'app-pai',
  standalone: true,
  imports: [Filho],
  templateUrl: './pai.html',
  styleUrl: './pai.scss',
})
export class Pai {
  dadoParaFilho: number = 1;
  valoresRecebidos: number[] = [];

  receberDado(valor: number): void {
    this.valoresRecebidos.push(valor);
    this.dadoParaFilho = valor;
  }
}
