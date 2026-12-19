import {  Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { ICategory } from '../../core/interfaces/category/category.interface';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCardComponent, TranslatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class HomeComponent implements OnInit {
  private readonly _CategoriesService =inject(CategoriesService);
  protected readonly categoriesList = signal<ICategory[]>([]);

  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories():void{
    this._CategoriesService.getAllCategories().subscribe({
      next:(res)=>{
        this.categoriesList.set(res.data);
        console.log(res.data);
      },
    })
  }

}
