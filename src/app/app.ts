import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { JewelryList } from './jewelry-list/jewelry-list';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,JewelryList, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('JewelryShop');
}
