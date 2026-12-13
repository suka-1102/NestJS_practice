import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsString } from 'class-validator';

// 作成用: 3つとも必須
export class CreatePostDto {
  @IsString()     // 文字列であること
  @IsNotEmpty()   // 空でないこと
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsString()
  @IsNotEmpty()
  author: string;
}

// 更新用: 同じルールで、全部省略OK
export class UpdatePostDto extends PartialType(CreatePostDto) {}