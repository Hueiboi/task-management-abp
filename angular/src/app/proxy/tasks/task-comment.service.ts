import type { CreateUpdateTaskCommentDto, TaskCommentDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import type { ListResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TaskCommentService {
  private restService = inject(RestService);
  apiName = 'TaskManagement';
  

  create = (input: CreateUpdateTaskCommentDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskCommentDto>({
      method: 'POST',
      url: '/api/task-comment',
      body: input,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/task-comment/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getList = (taskId: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ListResultDto<TaskCommentDto>>({
      method: 'GET',
      url: `/api/task-comment/${taskId}`,
    },
    { apiName: this.apiName,...config });
  

  update = (id: string, input: CreateUpdateTaskCommentDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskCommentDto>({
      method: 'PUT',
      url: `/api/task-comment/${id}`,
      body: input,
    },
    { apiName: this.apiName,...config });
}