import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Usuario {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-listar-contatos',
  standalone: true,
  templateUrl: './listar-contatos.page.html',
  styleUrls: ['./listar-contatos.page.scss'],
  imports: [CommonModule, IonicModule, HttpClientModule]
})
export class ListarContatosPage implements OnInit {

  usuarios: Usuario[] = [];   // <<<<< ESSA LINHA É A MAIS IMPORTANTE

  private apiUrl = 'https://jsonplaceholder.typicode.com/users';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: (err) => console.error(err)
    });
  }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }
}











