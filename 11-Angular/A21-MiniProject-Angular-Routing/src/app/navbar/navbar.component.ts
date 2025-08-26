import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
    imgUrl="../assets/logo.jpeg";
    tags=["Home","About","Contact","Products"];
    link=["/home","/about","/contact","/products"];
    button="Sign Up";
    taging: Tags[]=[
      {link:"/home",tags:"Home"},
      {link:"/about",tags:"About"},
      {link:"/contact",tags:"Contact"},
      {link:"/products",tags:"Products"},
    ]
}
class Tags{
    link:string="";
    tags:string="";
}