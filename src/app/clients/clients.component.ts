import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ClientService } from '../services/client.service';
import { Observable } from 'rxjs/internal/Observable';
import { Client } from '../model/client.model';
import { catchError, map, throwError } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.css']
})
export class ClientsComponent implements OnInit {

  clients!: Observable<Array<Client>>;
  errorMessage: string | undefined;
  formulaireDeRecherche: FormGroup | undefined;

  constructor(private clientService: ClientService, private form: FormBuilder) { }

  ngOnInit(): void {

    this.formulaireDeRecherche = this.form.group({
      motCle: this.form.control("")
    });

    this.gestionRechercheClients();

  }

  gestionRechercheClients() {
    let keyWord = this.formulaireDeRecherche?.value.motCle;
    this.clients = this.clientService.rechercheClients(keyWord)
      .pipe(
        catchError(error => {
          this.errorMessage = error.message;
          return throwError(() => error);
        })
      );
  }

  /*gestionRechercheClients2() {
    let keyWord = this.formulaireDeRecherche?.value.motCle;
    this.clientService.rechercheClients(keyWord)
      .subscribe({
        next : (data)=>{
          this.clients = data;
        },
        error : (err)=>{
          this.errorMessage = err.message;
        }
      }
       
      );
}*/


  gestionDeleteClient(client: Client) {
    let confirmation = confirm("Etes-vous sûre de vouloir supprimer ?");
    if (!confirmation) return;

    this.clientService.deleteClient(client.id).subscribe({
      next: (data) => {
        // this.gestionRechercheClients();
        this.clients = this.clients.pipe(
          map(data => {
            let index = data.indexOf(client); //on recupere l'indice de l'element sur lequel on a cliqué pr supprimer
            data.slice(index, 1); //on met a jour data ie on supprime cet element
            return data;
          })
        )
      },
      error: err => {
        console.log(err);
      }
    });
  }

}
