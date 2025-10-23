import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { catchError, map } from "rxjs/operators";
import { Observable, throwError } from "rxjs";
import { ApiResponse } from "../../../shared/model/api-response.model";
import { Task } from "../model/task.model";
import { environment } from "../../../../environments/environment";
import { ApiError } from "../../../shared/model/api-error.model";
import { Attachment } from "../model/attachments";
import { AuthService } from "../../auth/services/auth.service";

@Injectable({ providedIn: "root" })
export class TaskService {
  private readonly baseUrl = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient, private authService: AuthService) {}

  getAll(term?: string): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.baseUrl}${term ? '/search?q='+term : "" }`).pipe(
      map((res) => res ?? []),
      catchError((err: ApiError) => throwError(() => err))
    );
  }

  create(task: Partial<Task>): Observable<Task> {
    return this.http.post<ApiResponse<Task>>(this.baseUrl, task).pipe(
      map((res) => res.data!),
      catchError((err: ApiError) => throwError(() => err))
    );
  }

  toogle(id: string, task: Partial<Task>): Observable<Task> {
    return this.http.patch<Task>(`${this.baseUrl}/${id}/toggle`, task).pipe(
      map((res) => res!),
      catchError((err: ApiError) => throwError(() => err))
    );
  }

  update(id: string, task: Partial<Task>): Observable<Task> {
    return this.http.put<Task>(`${this.baseUrl}/${id}`, task).pipe(
      map((res) => res!),
      catchError((err: ApiError) => throwError(() => err))
    );
  }
  delete(id: string): Observable<void> {
    console.log(id);

    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      map(() => void 0),
      catchError((err: ApiError) => throwError(() => err))
    );
  }

  completed(): Observable<Task[]> {
    return this.http
      .get<Task[]>(`${this.baseUrl}/completed`)
      .pipe(
        map((res) => res ?? []),
        catchError((err: ApiError) => throwError(() => err))
      );
  }

  pending(): Observable<Task[]> {
    const email = this.authService.getUser()?.email;
    return this.http
      .get<Task[]>(`${this.baseUrl}/pending`)
      .pipe(
        map((res) => res ?? []),
        catchError((err: ApiError) => throwError(() => err))
      );
  }
  uploadAttachment(file: File, taskId: string): Observable<Attachment> {
    const formData = new FormData();
    formData.append("file", file);
    return this.http
      .post<ApiResponse<Attachment>>(
        `${this.baseUrl}/${taskId}/attachments`,
        formData
      )
      .pipe(
        map((res) => res.data!),
        catchError((err: ApiError) => throwError(() => err))
      );
  }
}
