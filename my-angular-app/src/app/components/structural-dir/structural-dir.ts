import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-dir',
  imports: [CommonModule,FormsModule],
  templateUrl: './structural-dir.html',
  styleUrl: './structural-dir.css'
})
export class StructuralDir {
isDiv1Visiable:boolean=true;

isDiv2Visiable:boolean=true;

num1:string='';
num2:string='';


showDiv1(){
  this.isDiv1Visiable=true;
}
hideDiv1(){
  this.isDiv1Visiable=false;
}

toggleDiv2(){
   this.isDiv2Visiable=!this.isDiv2Visiable;
  // if(this.isDiv2Visiable==true){
  //   this.isDiv2Visiable=false;
  // }
  // else{
  //   this.isDiv2Visiable=true;
  // }
}

}
