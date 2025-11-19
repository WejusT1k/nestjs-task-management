import { TaskStatus } from '../task-status.enum';
import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus)
  @ApiProperty({
    enum: TaskStatus,
    enumName: 'TaskStatus',
    isArray: false,
  })
  status: TaskStatus;
}
