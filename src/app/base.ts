import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Base {
  private http= inject(HttpClient)
  private url="https://chat-4b282-default-rtdb.europe-west1.firebasedatabase.app/ekszerek.json"
  // constructor(http:HttpClient){}

  getJewelry(){
    return this.http.get(this.url)
  }
}
