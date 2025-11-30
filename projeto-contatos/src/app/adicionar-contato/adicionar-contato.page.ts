import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from '../services/firebase.service';

@Component({
  selector: 'app-adicionar-contato',
  standalone: true,
  imports: [IonicModule, FormsModule],
  templateUrl: './adicionar-contato.page.html',
  styleUrls: ['./adicionar-contato.page.scss'],
})
export class AdicionarContatoPage {
  nome: string = '';
  telefone: string = '';

  constructor(private firebaseService: FirebaseService) {}

  salvar() {
    if (!this.nome || !this.telefone) {
      alert('Preencha todos os campos!');
      return;
    }

    this.firebaseService.addContato({
      nome: this.nome,
      telefone: this.telefone
    }).then(() => {
      alert('Contato salvo com sucesso!');
      this.nome = '';
      this.telefone = '';
    });
  }
}




