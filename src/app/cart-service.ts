import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  kosar:any=[]
  private _kosarSignal = signal([])
  kosarSignal = this._kosarSignal.asReadonly()

  addProduct(jewelry:any){
     console.log("Service ",jewelry)
    this.kosar.push(jewelry)
    this._kosarSignal.set(this.kosar)
  }
}
