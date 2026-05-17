import { Component, OnInit } from '@angular/core';
import { PostSevice } from '../../services/post.service';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-one',
  templateUrl: './post-one.component.html',
  styleUrls: ['./post-one.component.scss']
})
export class PostOneComponent implements OnInit {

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
