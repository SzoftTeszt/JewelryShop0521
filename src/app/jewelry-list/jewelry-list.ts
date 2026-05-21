import { Component, inject } from '@angular/core';
import { Base } from '../base';
import { JsonPipe } from '@angular/common';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-jewelry-list',
  imports: [JsonPipe],
  templateUrl: './jewelry-list.html',
  styleUrl: './jewelry-list.css',
})
export class JewelryList {
  base = inject(Base)
  kosarService =inject(CartService)
  ekszerek:any=[]

  constructor(){
    this.base.getJewelry().subscribe(
      (adatok:any)=>this.ekszerek=adatok
    )
  }

  addJewelry(jewelry:any){
    // console.log("component",jewelry)
    const p={id:jewelry.id, name:jewelry.name, price:jewelry.deposit}
    this.kosarService.addProduct(p)
  }

}
