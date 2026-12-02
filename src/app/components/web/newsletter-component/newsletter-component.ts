import {Component, computed, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';
import {NgbAlert} from '@ng-bootstrap/ng-bootstrap';

interface Newsletter{
  email: string;
  promoCode: string;
}

@Component({
  imports: [
    NgbAlert,
    FormField
  ],
  selector: 'app-newsletter-component',
  styleUrl: './newsletter-component.scss',
  templateUrl: './newsletter-component.html',
})
export class NewsletterComponent {

  newsletterModel = signal<Newsletter>({
    email: '',
    promoCode: '',
  });

  newsletterForm = form(this.newsletterModel);

  isSubmitted = signal<boolean>(false);
  subscribedEmail = signal<string>('');

  isEmailValid = computed(() => {
    const val = this.newsletterForm.email().value().trim();
    return val.length > 3 && val.includes('@');
  });

  handleSubscribe(): void {
    if (!this.isEmailValid()) return;

    this.subscribedEmail.set(this.newsletterForm.email().value());
    this.isSubmitted.set(true);

    this.newsletterForm.email().reset('');
    this.newsletterForm.promoCode().reset('');

  }

  resetAlert(): void{
    this.isSubmitted.set(false);
  }



}
