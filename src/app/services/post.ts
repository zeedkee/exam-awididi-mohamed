import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable, of } from 'rxjs';

import { PostModel } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private apiUrl = 'http://localhost:3000/postList'; // backend

  private postList: PostModel[] = [
    { id: '1', titre: "Premier post", contenu: 'détails premier post' },
    { id: '2', titre: "Deuxième post", contenu: 'détails deuxième post' },
    { id: '3', titre: "Troisième post", contenu: 'détails troisième post' }
  ];

  constructor(private http: HttpClient) {}

  // pour l'examen, il suffit
  getPosts(): Observable<PostModel[]> {
    return this.http.get<PostModel[]>(this.apiUrl);
  }
  
}
