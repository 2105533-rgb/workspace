import { Component, OnInit } from '@angular/core';
import { InventoryService } from '../../shared/services/inventory.service';

@Component({
  selector: 'app-inventory-management',
  templateUrl: './inventory-management.component.html',
  styleUrls: ['./inventory-management.component.scss']
})
export class InventoryManagementComponent implements OnInit {
  inventoryItems: any[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadInventory();
  }

  loadInventory(): void {
    this.loading = true;
    this.inventoryService.getInventory().subscribe(
      (data) => {
        this.inventoryItems = data;
        this.loading = false;
      },
      (error) => {
        this.error = 'Failed to load inventory';
        this.loading = false;
      }
    );
  }

  updateInventory(item: any): void {
    this.inventoryService.updateInventory(item).subscribe(
      () => {
        this.loadInventory();
      },
      (error) => {
        this.error = 'Failed to update inventory';
      }
    );
  }

  deleteInventory(itemId: number): void {
    this.inventoryService.deleteInventory(itemId).subscribe(
      () => {
        this.loadInventory();
      },
      (error) => {
        this.error = 'Failed to delete inventory item';
      }
    );
  }
}