import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../models/post.model';

@Component({
  selector: 'app-red-social',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './red-social.html',
  styleUrl: './red-social.css',
})
export class RedSocialComponent {
  posts: Post[] = [];
  likes: { [postId: number]: number } = {};
  likedPosts: Set<number> = new Set();

  nuevoMensaje = '';
  nuevoNombre = '';
  nextId = 1;

  publicar(): void {
    const mensaje = this.nuevoMensaje.trim();
    const nombre = this.nuevoNombre.trim();
    if (!mensaje || !nombre) return;

    const nuevoPost: Post = {
      id: this.nextId++,
      userId: 0,
      title: nombre,
      body: mensaje,
    };

    this.posts.unshift(nuevoPost);
    this.likes[nuevoPost.id] = 0;
    this.nuevoMensaje = '';
    this.nuevoNombre = '';
  }

  toggleLike(postId: number): void {
    if (this.likedPosts.has(postId)) {
      this.likedPosts.delete(postId);
      this.likes[postId]--;
    } else {
      this.likedPosts.add(postId);
      this.likes[postId]++;
    }
  }

  isLiked(postId: number): boolean {
    return this.likedPosts.has(postId);
  }

  getAvatarColor(post: Post): string {
    const colors = ['#f97316', '#8b5cf6', '#06b6d4', '#10b981', '#f43f5e', '#eab308'];
    return colors[post.title.charCodeAt(0) % colors.length];
  }

  getInitial(post: Post): string {
    return post.title.charAt(0).toUpperCase();
  }

  getAuthor(post: Post): string {
    return post.title;
  }

  get charsRestantes(): number {
    return 280 - this.nuevoMensaje.length;
  }

  get formularioValido(): boolean {
    return this.nuevoMensaje.trim().length > 0 &&
           this.nuevoNombre.trim().length > 0 &&
           this.nuevoMensaje.length <= 280;
  }
}