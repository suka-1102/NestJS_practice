import { Body, Controller, Get, Post } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import type { PostType } from './post.interface.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Post()
  create(@Body() post: PostType): void {
    this.postsService.create(post);
  }
 }
