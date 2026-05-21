import { Routes } from '@angular/router';
import { JewelryList } from './jewelry-list/jewelry-list';
import { Cartlist } from './cartlist/cartlist';

export const routes: Routes = [
    {path:"", component:JewelryList},
    {path:"cart", component:Cartlist},
];
