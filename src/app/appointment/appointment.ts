import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-appointment',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './appointment.html',
  styleUrl: './appointment.scss',
})
export class Appointment {
  form: FormGroup;
  submitting = signal(false);
  submitted = signal(false);
  error = signal<string | null>(null);

  private formspreeURL = 'https://formspree.io/f/mldnkrqr'; // Replace with your actual Formspree endpoint

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      message: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.submitting.set(true);
    this.error.set(null);

    this.http.post(this.formspreeURL, this.form.value).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
        this.form.reset();
      },
      error: (err) => {
        this.submitting.set(false);
        this.error.set('Failed to send. Please try again later.');
        console.error(err);
      },
    });
  }
}
