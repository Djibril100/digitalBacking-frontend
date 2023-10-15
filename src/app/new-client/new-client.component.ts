import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClientService } from '../services/client.service';
import { Client } from '../model/client.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-client',
  templateUrl: './new-client.component.html',
  styleUrls: ['./new-client.component.css']
})
export class NewClientComponent {

  newClientFormGroup: FormGroup | undefined;

  constructor(private form: FormBuilder, private clientService: ClientService,
    private router: Router) { }

  ngOnInit(): void {
    this.newClientFormGroup = this.form.group({
      nom: this.form.control(null, [Validators.required, Validators.minLength(3)]),
      prenom: this.form.control(null, [Validators.required, Validators.minLength(3)]),
      email: this.form.control(null, [Validators.required, Validators.email]),
    });
  }

  gestionSaveClient() {
    let client: Client = this.newClientFormGroup?.value;
    this.clientService.saveClient(client).subscribe({
      next: data => {
        alert("Client enregistré avec succès !");
        //this.newClientFormGroup?.reset();
        this.router.navigateByUrl("/clients");
      },
      error: err => {
        console.log(err);
      }
    });
  }

}
