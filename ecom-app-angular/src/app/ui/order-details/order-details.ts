import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-order-details',
  standalone: false,
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails implements OnInit{

  orderId : string;
  orderDetails : any;

  constructor(private route : ActivatedRoute, private http : HttpClient) {
    this.orderId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.http.get("http://localhost:8088/api/orders/"+this.orderId).subscribe({
      next : order => {
        this.orderDetails = order;
      },
      error : err => {
        console.log(err);
      }
    })
  }

  getTotal(orderDetails: any) {
    let total = 0;
    orderDetails.productItems.forEach((pi: { price: number; quantity: number; }) =>{
      total = total + (pi.price * pi.quantity);
    })
    return total;
  }
}
