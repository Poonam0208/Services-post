import { Component, OnInit } from '@angular/core';
import { PostSevice } from '../../services/post.service';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-three',
  templateUrl: './post-three.component.html',
  styleUrls: ['./post-three.component.scss']
})
export class PostThreeComponent implements OnInit {

  postsArr: Array<Ipost> =[]
  // private postsSevice =  new PostSevice()
  constructor(
    
    private postsSevice : PostSevice
  ) { }

  ngOnInit(): void {
    this.postsArr = this.postsSevice.fetchPosts()
  }

   onRemove(id : number){
    console.log(id)
    this.postsSevice.removePost(id)
  }

}
