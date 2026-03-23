import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../product/product';
@Component({
  selector: 'app-root',
  imports: [CommonModule,Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo-project');
  displayProducts=false;
  productList:any[]=[];
  handleFetch=async()=>{
    try {
      const response=await fetch('https://fakestoreapi.com/products');
      const jsonResponse=await response.json();
      this.productList=Array.isArray(jsonResponse)?jsonResponse:[];
      console.log(this.productList);
    } catch (error) {
      console.log(error);
    }
  }
  showProducts(){
    this.displayProducts=true;
  }
 

}
