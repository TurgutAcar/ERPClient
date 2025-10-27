import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SharedModule } from '../../modules/shared-module';
import { OrderPipe } from '../../pipes/order.pipe';
import { OrderModel } from '../../models/order.model';
import { HttpService } from '../../services/http.service';
import { SwalService } from '../../services/swal.service';
import { NgForm } from '@angular/forms';
import { ProductModel } from '../../models/product.model';
import { CustomerModel } from '../../models/customer.model';
import { OrderDetailModel } from '../../models/order-detaill.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-orders.component',
  imports: [SharedModule,OrderPipe],
  providers:[DatePipe],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  orders:OrderModel[]=[];
  customers:CustomerModel[]=[];
  products:ProductModel[]=[];
  createDetail:OrderDetailModel=new OrderDetailModel();
  updateDetail:OrderDetailModel=new OrderDetailModel();

  search:string="";

  @ViewChild("createModalCloseBtn") createModalCloseBtn:ElementRef<HTMLButtonElement> |undefined;
  @ViewChild("updateModalCloseBtn") updateModalCloseBtn:ElementRef<HTMLButtonElement> |undefined;
      
  createModel:OrderModel=new OrderModel();
  updateModel:OrderModel=new OrderModel();

  constructor(
    private http:HttpService,
    private swal:SwalService,
    private date:DatePipe
  ){
    this.createModel.date =this.date.transform(new Date(),"yyyy-MM-dd") ??"";
    this.createModel.deliveryDate =this.date.transform(new Date(),"yyyy-MM-dd") ??"";

  }
  ngOnInit(): void {
    this.getAll();
    this.getAllProducts();
    this.getAllCustomers();
    window.addEventListener('message', (event) => {
    
  });

  }
  getAll(){
    this.http.post<OrderModel[]>("Orders/GetAll",{},(res)=>{
      this.orders=res;
    });
  }
  getAllProducts(){
    this.http.post<ProductModel[]>("Products/GetAll",{},(res)=>{
      this.products=res;
    });
  }
   getAllCustomers(){
    this.http.post<CustomerModel[]>("Customers/GetAll",{},(res)=>{
      this.customers=res;
    });
  }
  addCreateDetail(){
    const product = this.products.find(p=>p.id==this.createDetail.productId);
    if(product){
      this.createDetail.product=product;
    }
    this.createModel.details.push(this.createDetail);
    this.createDetail = new OrderDetailModel();
  }
   addUpdateDetail(){
    const product = this.products.find(p=>p.id==this.updateDetail.productId);
    if(product){
      this.updateDetail.product=product;
    }
    this.updateModel.details.push(this.updateDetail);
    this.updateDetail = new OrderDetailModel();
  }
    removeCreateDetail(index:number){
      console.log("aaaa");
    this.createModel.details.splice(index,1);
    this.createDetail = new OrderDetailModel();

  }
     removeUpdateDetail(index:number){
    this.updateModel.details.splice(index,1);
    this.updateDetail = new OrderDetailModel();
  }
  create(form:NgForm){
    if(form.valid){
      this.http.post<string>("Orders/Create",this.createModel,(res)=>{
        this.swal.callToast(res);
        this.createModel=new OrderModel();
         this.createModel.date =this.date.transform(new Date(),"yyyy-MM-dd") ??"";
        this.createModel.deliveryDate =this.date.transform(new Date(),"yyyy-MM-dd") ??"";
        this.createModalCloseBtn?.nativeElement.click();
        this.getAll();
      });
    }
  }
  deleteById(model:OrderModel){
    //const number:string="TS" + model.orderNumberYear + model.orderNumber;
    this.swal.callSwal("Siparişi Sil?",`${model.customer.name} - ${model.number} numaralı siparişi silmek istiyor musunuz?`,
      ()=>{
        this.http.post<string>("Orders/DeleteById",{id:model.id},(res)=>{
            this.getAll();
            this.swal.callToast(res,"info");
        });
      }
    )
  }
  get(model:OrderModel){
    this.updateModel={...model};
    console.log(this.updateModel);
  }
  update(form:NgForm){
    if(form.valid){
          console.log(this.updateModel);

      this.http.post<string>("Orders/Update",this.updateModel,(res)=>{
        this.swal.callToast(res);
        this.updateModalCloseBtn?.nativeElement.click();
        this.getAll();
      });
    }
  }



}
