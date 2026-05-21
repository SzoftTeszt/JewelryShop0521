import { Component, inject } from '@angular/core';
import { CartService } from '../cart-service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-cartlist',
  imports: [JsonPipe],
  templateUrl: './cartlist.html',
  styleUrl: './cartlist.css',
})
export class Cartlist {
  kosarService=inject(CartService)
}
