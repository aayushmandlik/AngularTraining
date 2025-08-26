import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'any';
  public Celcius: any="";
  public Fahren: any="";

  constructor(){}

  ngOnInit(): void {
    
  }

  C(){
    this.Celcius=(this.Fahren-32)*5/9;
  }
  F(){
    this.Fahren=((this.Celcius*9)/5)+32;
  }

}
