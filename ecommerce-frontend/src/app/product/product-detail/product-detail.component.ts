import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../shared/services/product.service';
import { ReviewService } from '../../shared/services/review.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: any;
  reviews: any[] = [];
  productId: string;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private reviewService: ReviewService
  ) { }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    this.getProductDetails();
    this.getProductReviews();
  }

  getProductDetails(): void {
    this.productService.getProductById(this.productId).subscribe(data => {
      this.product = data;
    });
  }

  getProductReviews(): void {
    this.reviewService.getReviewsByProductId(this.productId).subscribe(data => {
      this.reviews = data;
    });
  }
}