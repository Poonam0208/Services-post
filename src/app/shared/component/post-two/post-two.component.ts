import { Component, OnInit } from '@angular/core';
import { PostSevice } from '../../services/post.service';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-two',
  templateUrl: './post-two.component.html',
  styleUrls: ['./post-two.component.scss']
})
export class PostTwoComponent implements OnInit {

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
