import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReviewService } from '../../shared/services/review.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.scss']
})
export class ReviewComponent implements OnInit {
  reviewForm: FormGroup;
  productId: string;

  constructor(
    private fb: FormBuilder,
    private reviewService: ReviewService,
    private route: ActivatedRoute
  ) {
    this.reviewForm = this.fb.group({
      rating: ['', [Validators.required]],
      comment: ['', [Validators.required, Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
  }

  submitReview(): void {
    if (this.reviewForm.valid) {
      const reviewData = {
        productId: this.productId,
        rating: this.reviewForm.value.rating,
        comment: this.reviewForm.value.comment
      };

      this.reviewService.submitReview(reviewData).subscribe(response => {
        // Handle successful review submission
        console.log('Review submitted successfully', response);
        this.reviewForm.reset();
      }, error => {
        // Handle error in review submission
        console.error('Error submitting review', error);
      });
    }
  }
}