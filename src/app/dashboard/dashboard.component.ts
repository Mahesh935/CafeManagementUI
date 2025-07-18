import { ApiService } from './../Services/api.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  data: any;

constructor(private apiService:ApiService){}

  ngOnInit(): void {
    this.getDashboardData();

  }
  getDashboardData() {
    this.apiService.dashboardDetails().subscribe(res=>{
      console.log(res);
      this.data = res;
    })
  }
}
