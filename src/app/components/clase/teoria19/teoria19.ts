import {Component, signal} from '@angular/core';
import {form, FormField, minLength, pattern, required} from '@angular/forms/signals';

interface UserProfile {
  username: string;
  userEmail: string;
}

@Component({
  imports: [
    FormField
  ],
  selector: 'app-teoria19',
  styleUrl: './teoria19.scss',
  templateUrl: './teoria19.html',
})
export class Teoria19 {
  profileModel = signal<UserProfile>({
    userEmail: '',
    username: ''
  });

  profileForm = form(this.profileModel, (schema) => {
    required(schema.username, {message: 'Username is required'});
    minLength(schema.username, 3, {message: 'Username length minimun 3 characters'});
    required(schema.userEmail, {message: 'UserEmail is required'});
    pattern(schema.userEmail, new RegExp('^([a-zA-Z\.\\-\_]+)@([a-zA-Z]+)\\.([a-zA-Z]+){2,5}$'),
      {message: 'Invalid email address. Format a@a.co'});
    pattern(schema.username, new RegExp('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$'),
      {message: 'Invalid user format. Aa&4'});
  });
}
















