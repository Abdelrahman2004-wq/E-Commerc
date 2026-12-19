import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { BrandService } from '../../core/services/brands/brand.service';
import { IBrand } from '../../core/interfaces/brand/brand.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit {
  private readonly _BrandService =inject(BrandService);
  brands: WritableSignal<IBrand[]> = signal<IBrand[]>([]);


  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands():void{
    this._BrandService.getAllBrands().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.brands.set(res.data);
      },
    })
  }
}
