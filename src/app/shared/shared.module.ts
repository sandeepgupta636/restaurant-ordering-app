import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { SkeletonModule } from 'primeng/skeleton';
import { EmptyStateComponent } from './components/empty-state.component';
import { FoodCardComponent } from './components/food-card.component';
import { PriceSummaryComponent } from './components/price-summary.component';
import { QtyStepperComponent } from './components/qty-stepper.component';
import { MoneyPipe } from './pipes/money.pipe';

const DECLARATIONS = [EmptyStateComponent, FoodCardComponent, PriceSummaryComponent, QtyStepperComponent, MoneyPipe];
const MODULES = [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, ButtonModule, InputTextModule, InputTextareaModule, SkeletonModule];

@NgModule({
  declarations: DECLARATIONS,
  imports: MODULES,
  exports: [...DECLARATIONS, ...MODULES],
})
export class SharedModule {}
