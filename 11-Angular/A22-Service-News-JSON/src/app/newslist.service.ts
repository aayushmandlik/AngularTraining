import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NewslistService {

  constructor() { }
  news=[
    {id:1,title:"News Title 1",description:"This is news description 1"},
    {id:2,title:"News Title 2",description:"This is news description 2"},
    {id:3,title:"News Title 3",description:"This is news description 3"},
    {id:4,title:"News Title 4",description:"This is news description 4"},
    {id:5,title:"News Title 5",description:"This is news description 5"}
  ]

  getNews(){
    return this.news;
  }
}
