import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Compte } from '../model/compte.model';

@Injectable({
  providedIn: 'root'
})
export class CompteService {

  backendHost: string = "http://localhost:8082";
  constructor(private http: HttpClient) { }

  public afficheComptes(idCompte: string, page: number, size: number): Observable<Compte> {
    return this.http.get<Compte>(this.backendHost + "/comptes/" + idCompte + "/pageOperations" + "?page=" + page + "&size=" + size);
  }
}
