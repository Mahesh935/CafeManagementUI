import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-bill-view-products',
  imports: [CommonModule],
  templateUrl: './bill-view-products.component.html',
  styleUrl: './bill-view-products.component.scss'
})
export class BillViewProductsComponent {

@Input() products:any=[];
@Output() close = new EventEmitter<any>();

onClose(){
  this.close.emit(true);
}

}
