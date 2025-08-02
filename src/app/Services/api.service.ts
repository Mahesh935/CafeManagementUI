import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  apiUrl:string="http://localhost:8080";

  constructor(private http:HttpClient) { }


  /* users API */
   signup(data: any): Observable<any> {
    return this.http.post(this.apiUrl+"/user/signup", data);
  }

   login(data: any): Observable<any> {
    return this.http.post(this.apiUrl+"/auth/authenticate", data);
  }

   forgotPass(data: any): Observable<any> {
    return this.http.post(this.apiUrl+"/auth/forgotPassword", data);
  }

  changePassword(data:any){
    return this.http.post(this.apiUrl+'/user/changePassword',data);
  }

   getAllUser(){
    return this.http.get(this.apiUrl+'/user/getAllUser');
   }

   updateUserStatus(data:any){
    return this.http.put(this.apiUrl+'/user/updateUser',data, { responseType: 'text' });
   }

  /* dashboard Api */
  dashboardDetails(){
    return this.http.get(this.apiUrl+'/dashboard/details');
  }

  /* Category APIs */
   addCategory(data:any){
    return this.http.post(this.apiUrl+'/category/addCategory',data, { responseType: 'text' });
  }

  getAllcategory(){
    return this.http.get(this.apiUrl+'/category/getAllCategory');
  }

  updateCategory(data:any){
    return this.http.post(this.apiUrl+'/category/updateCategory',data,{ responseType: 'text' });
  }

  /* products 7 APIs------------ */

   addProduct(data:any){
    return this.http.post(this.apiUrl+'/product/addProduct',data, { responseType: 'text' });
  }

  getAllProduct(){
    return this.http.get(this.apiUrl+'/product/getAllProducts');
  }

  updateProduct(data:any){
    return this.http.post(this.apiUrl+'/product/updateProduct',data,{ responseType: 'text' });
  }

  deleteProduct(id:number){
    return this.http.delete(this.apiUrl+'/product/deleteProduct/'+id,{ responseType: 'text'});
  }

  updateProductStatus(data:any){
    return this.http.post(this.apiUrl+'/product/updateProductStatus',data,{ responseType: 'text'});
  }

  getProductByCategoryId(id:number){
    return this.http.get(this.apiUrl+'/product/getProductByCategoryId/'+id,{ responseType: 'text' });
  }

  getProductById(id:number){
    return this.http.get(this.apiUrl+'/product/getProductById/'+id,{ responseType: 'text' });
  }

/* Bills Apis */
  generateReport(data:any){
    return this.http.post(this.apiUrl+'/bill/generateReport',data,{ responseType: 'text' });
  }

  getBills(){
    return this.http.get(this.apiUrl+'/bill/getBills');
  }

  getPdf(data:any){
    return this.http.post(this.apiUrl+'/bill/getPdf',data,{responseType: 'blob'});
  }

  deleteBill(id:number){
    return this.http.delete(this.apiUrl+'/bill/deleteBill/'+id);
  }
}
