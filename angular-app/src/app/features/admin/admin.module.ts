import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { InventoryManagementComponent } from './components/inventory-management/inventory-management.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AuthGuard } from '../../core/guards/auth.guard';

@NgModule({
  declarations: [
    DashboardComponent,
    InventoryManagementComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild([
      { 
        path: '', 
        component: DashboardComponent,
        canActivate: [AuthGuard],
        data: { requiresAdmin: true }
      },
      { 
        path: 'inventory', 
        component: InventoryManagementComponent,
        canActivate: [AuthGuard],
        data: { requiresAdmin: true }
      }
    ])
  ]
})
export class AdminModule { }
