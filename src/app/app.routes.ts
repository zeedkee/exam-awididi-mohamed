import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';

import { PostList } from './components/post-list/post-list';

import { Login } from './components/login/login';

export const routes: Routes = [
    { path: '', component: PostList },
    { path: 'login', component: Login },
    { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }