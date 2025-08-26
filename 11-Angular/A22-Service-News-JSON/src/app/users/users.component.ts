import { Component,OnInit } from '@angular/core';
import { NewslistService } from '../newslist.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
    news={}
    constructor(newslist:NewslistService){
      this.news = newslist.getNews();
    }
    ngOnInit() : void{
      
    }
}
