import { Component, Input } from '@angular/core';

import { PostModel } from '../../models/post.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-item',
  imports: [CommonModule],
  templateUrl: './post-item.html',
  styleUrl: './post-item.css',
})
export class PostItem {

  @Input() post!: PostModel;
  @Input() index!: number;

}
