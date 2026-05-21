import { Component, inject } from '@angular/core';
import { CartService } from '../cart-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  router = inject(Router)
  kosarService = inject(CartService)

  kosarhoz(){
    this.router.navigate(["cart"])
  }
}
