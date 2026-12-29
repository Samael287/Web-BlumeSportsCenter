import { Component, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  contactChoice,
  ContactChoice,
  SITE_BY_ID,
  CONTACT_CHOICES,
} from '../../core/data/sites.data';
import { GymUiService } from '../../core/services/gym-ui.service';

@Component({
  selector: 'section[appContact]',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  preserveWhitespaces: true,
})
export class ContactComponent {
  private readonly ui = inject(GymUiService);
  private readonly nameInput = viewChild.required<ElementRef<HTMLInputElement>>('nameInput');
  readonly sites = SITE_BY_ID;
  readonly choices = CONTACT_CHOICES;
  readonly form = new FormGroup({
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    sede: new FormControl<ContactChoice | ''>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    mensaje: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });
  readonly status = signal('');
  readonly prepared = signal(false);
  private message = '';

  constructor() {
    effect(() => {
      const request = this.ui.contactRequest();
      if (!request) return;
      this.form.controls.sede.setValue(contactChoice(request.site));
      if (request.activity)
        this.form.controls.mensaje.setValue(
          'Me interesa ' + request.activity + '. Quisiera recibir más información.',
        );
      this.resetPrepared();
      requestAnimationFrame(() => {
        location.hash = 'contacto';
        document.getElementById('contacto')?.scrollIntoView();
        this.nameInput().nativeElement.focus({ preventScroll: true });
      });
    });
  }
  resetPrepared(): void {
    this.status.set('');
    this.prepared.set(false);
    this.message = '';
  }
  prepare(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.message =
      'Nombre: ' +
      value.nombre +
      '\nCorreo: ' +
      value.email +
      '\nSede: ' +
      value.sede +
      '\nConsulta: ' +
      value.mensaje;
    this.status.set(
      'Consulta preparada. Puedes copiarla. Todavía no se ha enviado a ningún centro.',
    );
    this.prepared.set(true);
  }
  async copy(): Promise<void> {
    if (!this.prepared()) return;
    try {
      await navigator.clipboard.writeText(this.message);
      this.status.set('Consulta copiada. No se ha enviado.');
    } catch {
      this.status.set(this.message);
    }
  }
}
