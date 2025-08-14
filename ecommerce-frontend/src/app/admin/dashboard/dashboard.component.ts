import { Component, OnInit } from '@angular/core';
import { InventoryService } from '../../shared/services/inventory.service';
import { ReviewService } from '../../shared/services/review.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalProducts: number;
  totalInventory: number;
  totalReviews: number;

  constructor(private inventoryService: InventoryService, private reviewService: ReviewService) { }

  ngOnInit(): void {
    this.loadDashboardMetrics();
  }

  loadDashboardMetrics(): void {
    this.inventoryService.getTotalProducts().subscribe(count => {
      this.totalProducts = count;
    });

    this.inventoryService.getTotalInventory().subscribe(count => {
      this.totalInventory = count;
    });

    this.reviewService.getTotalReviews().subscribe(count => {
      this.totalReviews = count;
    });
  }
}