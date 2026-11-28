/* eslint-disable prettier/prettier */
import { IsString, IsNotEmpty, ValidateNested, IsObject } from 'class-validator';
import { Type } from 'class-transformer';
import { ReportReferenceDto } from './report-reference.dto';

export class FormTeacherCommentDto {
  @IsString()
  @IsNotEmpty()
  comment: string;

  @ValidateNested()
  @Type(() => ReportReferenceDto)
  @IsNotEmpty()
  @IsObject()
  report: ReportReferenceDto;
}

