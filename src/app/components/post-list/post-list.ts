import { Component , OnInit } from '@angular/core';

import { PostService } from '../../services/post';
import { CommonModule } from '@angular/common';

import { PostItem } from '../post-item/post-item';
import { PostModel } from '../../models/post.model';


@Component({
  selector: 'app-post-list',
  imports: [CommonModule,PostItem          // <-- required for *ngFor, *ngIf
           ],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit {

  posts: PostModel[] = [];

  constructor(private postService: PostService) { }

  ngOnInit(): void {
    this.postService.getPosts().subscribe({
      next: (data: PostModel[]) => {
        this.posts = data;
      },
      error: (error) => {
        console.error('Error loading posts:', error);
        // You can also set a fallback or error message here
      }
    });
  }
}