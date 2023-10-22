import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { Compte } from '../model/compte.model';
import { CompteService } from '../services/compte.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-comptes',
  templateUrl: './comptes.component.html',
  styleUrls: ['./comptes.component.css']
})
export class ComptesComponent {

  comptesFormGroup!: FormGroup;
  currentPage: number = 0;
  size: number = 5;
  comptes!: Observable<Compte>;
  operationsFormGroup!: FormGroup;

  constructor(private compteService: CompteService, private form: FormBuilder, private route: Router) { }

  ngOnInit(): void {
    this.comptesFormGroup = this.form.group({
      idCompte: this.form.control("")
    });
    this.operationsFormGroup = this.form.group({
      typeOperation: this.form.control(null),
      montantOperation: this.form.control(0),
      descriptionOperation: this.form.control(null),
      compteDestination: this.form.control(null),

    });
  }

  gestionRechercheComptes() {
    let idCompte: string = this.comptesFormGroup.value.idCompte;
    this.comptes = this.compteService.afficheComptes(idCompte, this.currentPage, this.size);
  }

  nextPage(page: number) {
    this.currentPage = page;
    this.gestionRechercheComptes();
  }

  gestionOperationsCompte() {

  }

}
