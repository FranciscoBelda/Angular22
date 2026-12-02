import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {form, FormField} from '@angular/forms/signals';

interface LoginData{
  email: string,
  password: string,
}

@Component({
  imports: [
    FormsModule,
    ReactiveFormsModule,
    FormField
  ],
  selector: 'app-teoria18',
  styleUrl: './teoria18.scss',
  templateUrl: './teoria18.html',
})
export class Teoria18 {
/*
 ANTIGUAMENTE en Angular...

 private readonly formBuilder: FormBuilder = inject(FormBuilder);

  nombre:string = "Angular"; // Forms Module

  formPersona: FormGroup = this.formBuilder.group({
    nombre: ['', Validators.required],
    edad: [0, Validators.required],
  })
  */

  // LO NUEVO
  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  submitted = signal<boolean>(false);

  loginForm = form(this.loginModel);


  onSubmit(event: SubmitEvent) {
    event.preventDefault();

    const credentials = this.loginModel();

    this.submitted.set(true);

    console.log('Credentials: ', credentials);

  }
}
