import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { PostInput, PostType } from './post.interface.js';

@Injectable()
export class PostsService {
  private readonly posts: PostType[] = [];

  findAll(): PostType[] {
    return this.posts;
  }

  create(input: PostInput): PostType {
    const post: PostType = {
      id: randomUUID(), // 重複しないIDを作る
      title: input.title,
      content: input.content,
      author: input.author,
      createdAt: new Date().toISOString(),
    };
    this.posts.push(post);
    return post;
  }

  findById(id: string): PostType {
    const post = this.posts.find((post) => post.id === id);
    if (!post) {
      throw new NotFoundException(`Post ${id} not found`);
    }
    return post;
  }

  update(id: string, input: Partial<PostInput>): PostType {
    const post = this.findById(id);
    post.title = input.title ?? post.title;
    post.content = input.content ?? post.content;
    post.author = input.author ?? post.author;
    return post;
  }

  remove(id: string): void {
    const post = this.findById(id);
    this.posts.splice(this.posts.indexOf(post), 1);
  }
}
