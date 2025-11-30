import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  constructor(private firestore: Firestore) {}

  addContato(contato: any) {
    const ref = collection(this.firestore, 'contatos');
    return addDoc(ref, contato);
  }

  listarContatos(): Observable<any[]> {
    const ref = collection(this.firestore, 'contatos');
    return collectionData(ref, { idField: 'id' }) as Observable<any[]>;
  }
}




