import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-filho',
  standalone: true,
  imports: [],
  templateUrl: './filho.html',
  styleUrl: './filho.scss',
})
export class Filho {
  @Input() dadoRecebido: number = 0;
  @Output() dadoEnviado = new EventEmitter<number>();
  
  isEmitting = false;

  emitirValorParaPai(): void {
    if (this.isEmitting) return;
    
    this.isEmitting = true;
    setTimeout(() => {
      this.dadoEnviado.emit(this.dadoRecebido + 1);
      this.isEmitting = false;
    }, 1000);
  }
}
