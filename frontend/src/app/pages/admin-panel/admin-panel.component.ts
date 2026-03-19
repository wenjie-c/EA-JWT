import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService, Usuario } from '../../services/auth.service';
import { catchError, throwError } from 'rxjs';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [],
  templateUrl: './admin-panel.component.html',
  styleUrl: './admin-panel.component.css'
})
export class AdminPanelComponent implements OnInit{
  autenticador = inject(AuthService);
  users = signal<Array<Usuario>>([]);
  statusMessage = signal<string>('Loading...');
  ngOnInit(): void {
    this.autenticador.accessAdminPanel()
    .pipe(
      catchError((err : HttpErrorResponse) => {
        if(err.status === HttpStatusCode.Unauthorized)
        {
          this.statusMessage.set("You are unauthorized");
          return throwError(() => "You are unauthorized");
        }
        else return throwError(() => 'Oops something went wrong');
      })
    )
    .subscribe((data)=>{
      this.users.set(data);
      this.statusMessage.set(`we have found ${data.length} users.`)
    })
  }
}
