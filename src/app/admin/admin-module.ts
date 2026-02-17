import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Admin } from './admin';
import { Dashboard } from './dashboard/dashboard';
import { Layout } from './layout/layout';
import { Button } from './button/button';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    Admin,
    Dashboard,
    Layout,
    Button
  ],
  imports: [
    CommonModule,
    RouterModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
