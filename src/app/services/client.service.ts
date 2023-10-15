import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Client } from '../model/client.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  backendHost: string = "http://localhost:8082";

  constructor(private http: HttpClient) { }

  public getClients(): Observable<Array<Client>> {
    return this.http.get<Array<Client>>(this.backendHost + "/clients");
  }

  public rechercheClients(motCle: string): Observable<Array<Client>> {
    return this.http.get<Array<Client>>(this.backendHost + "/clients/recherche?motCle=" + motCle);
  }

  public saveClient(client: Client): Observable<Client> {
    return this.http.post<Client>(this.backendHost + "/clients", client);
  }

  public deleteClient(id: number) {
    return this.http.delete(this.backendHost + "/clients/" + id);
  }
}
