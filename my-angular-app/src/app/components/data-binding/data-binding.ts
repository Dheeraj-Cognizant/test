import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {

  courseName : string="Angular 18";
  inputType="radio";
  stateName : string="Haryana";
  rollNo: number=123;
  isIndian: boolean=false;
  currentDate:Date=new Date();
  constructor(){

  }


  changeCourseName(){
    this.courseName="React js";
  }

  showAlert(message:string){
    alert(message)
  }
}
