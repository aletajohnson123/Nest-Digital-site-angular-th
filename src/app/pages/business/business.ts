
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-business',
  standalone: true,
  imports: [RouterModule],   // ✅ REQUIRED
  templateUrl: './business.html',
  styleUrl: './business.css'
})
export class Business {}
