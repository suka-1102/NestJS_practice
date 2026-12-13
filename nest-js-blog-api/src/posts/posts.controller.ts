import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import type { PostInput, PostType } from './post.interface.js';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Post()
  create(@Body() input: PostInput): PostType {
    return this.postsService.create(input);
  }

  @Get(":id")
  findById(@Param("id") id: string): PostType {
    return this.postsService.findById(id)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() input: Partial<PostInput>): PostType {
    return this.postsService.update(id, input);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): void {
    this.postsService.remove(id);
  }
}
