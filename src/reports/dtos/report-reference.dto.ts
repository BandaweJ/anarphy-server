import { IsInt, Min } from 'class-validator';

export class ReportReferenceDto {
  @IsInt()
  @Min(1)
  id: number;
}
