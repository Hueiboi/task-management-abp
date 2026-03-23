import type { AuditedEntityDto, EntityDto, PagedAndSortedResultRequestDto } from '@abp/ng.core';
import { TaskStatus } from './task-status.enum';
import { Tasks } from '..';
import { TaskCommentService } from './task-comment.service';

export interface TaskDto extends AuditedEntityDto<string> {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  projectId?: string;
  dueDate?: string | null;
  isApproved?: boolean;
  isRejected?: boolean;
  deletionReason?: string | null;
  weight?: number;
  assignedUserIds?: string[];
  assignedUserNames?: string[];
  assignedUserName?: string | null;
}

export interface UserLookupDto extends EntityDto<string> {
  userName?: string;
}

export interface CreateUpdateTaskCommentDto {
  taskId?: string;
  title?: string | null;
  content: string;
}

export interface CreateUpdateTaskDto {
  projectId?: string;
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  dueDate: string;
  weight?: number;
  assignedUserIds: string[];
}

export interface GetTasksInput extends PagedAndSortedResultRequestDto {
  projectId?: string | null;
  filterText?: string | null;
  status?: TaskStatus | null;
  assignedUserId?: string | null;
  isApproved?: boolean | null;
}

export interface TaskCommentDto extends EntityDto<string> {
  taskId?: string;
  title?: string | null;
  content?: string;
  creationName?: string;
  creationTime?: string;
}

