import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  registerForm = new FormGroup({
    cin: new FormControl('', Validators.required),
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', Validators.required),
    role: new FormControl('', Validators.required)
  });

  message: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.registerForm.invalid) {
      if (this.registerForm.controls['email'].errors?.['email']) {
        Swal.fire({
  icon: 'error',
  title: 'Erreur',
  text: 'Adresse email invalide !',
  position: 'top',
  customClass: {
    popup: 'custom-swal-popup',
    confirmButton: 'custom-swal-confirm-button'
  }
});

      } else if (this.registerForm.controls['password'].errors?.['minlength']) {
        Swal.fire({
  icon: 'error',
  title: 'Erreur',
  text: 'Le mot de passe doit contenir au moins 6 caractères.',
  position: 'top',
  customClass: {
    popup: 'custom-swal-popup',
    confirmButton: 'custom-swal-confirm-button'
  }
});
      } else {
               Swal.fire({
  icon: 'error',
  title: 'Erreur',
  text: 'Veuillez remplir tous les champs correctement.',
  position: 'top',
  customClass: {
    popup: 'custom-swal-popup',
    confirmButton: 'custom-swal-confirm-button'
  }
});
      }
      return;
    }

    const data = this.registerForm.value;

    if (data.password !== data.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Les mots de passe ne correspondent pas.',
        position: 'top',
        customClass: {
          popup: 'custom-swal-popup',
          confirmButton: 'custom-swal-confirm-button'
        }
      });
      return;
    }

    const { confirmPassword, ...payload } = data;

    this.authService.register(payload).subscribe({
      next: (Response) => {
        if (Response.status === 'success') {
          Swal.fire({
            icon: 'success',
            title: 'Inscription réussie',
            text: 'Votre compte a été créé avec succès !',
            position: 'top',
            customClass: {
              popup: 'custom-swal-popup',
              confirmButton: 'custom-swal-confirm-button'
           },
            confirmButtonText: 'OK'
          }).then(() => {
            localStorage.setItem('token', Response.token);
            this.router.navigate(['/login']);
          });
        } else {
          // Message d'erreur personnalisé en français
          let translatedMessage = this.translateBackendMessage(Response.message);
          Swal.fire({
            icon: 'error',
            title: 'Erreur d\'inscription',
            text: translatedMessage,
            position: 'top',
            customClass: {
              popup: 'custom-swal-popup',
              confirmButton: 'custom-swal-confirm-button'
            }
          });
        }
      },

      error: (error) => {
        console.error('Erreur serveur complète :', error.error);

        if (error.error?.errors) {
          const messages: string[] = [];
          for (const [field, msgs] of Object.entries(error.error.errors)) {
            messages.push(...(msgs as string[]));
          }

          Swal.fire({
            icon: 'error',
            title: 'Erreur de validation',
            html: messages.map(m => `<p>${this.translateBackendMessage(m)}</p>`).join(''),
            position: 'top',
            customClass: {
               popup: 'custom-swal-popup',
               confirmButton: 'custom-swal-confirm-button'
            }
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: this.translateBackendMessage(error.error?.message || 'Une erreur est survenue'),
            position: 'top',
            customClass: {
                popup: 'custom-swal-popup',
                confirmButton: 'custom-swal-confirm-button'
            }

          });
        }
      }
    });
  }

  // 🔁 Traduction personnalisée des messages backend vers le français
  translateBackendMessage(message: string): string {
    if (!message) return 'Une erreur est survenue.';

    const lower = message.toLowerCase();

    if (lower.includes('email') && lower.includes('taken')) {
      return 'Cette adresse email est déjà utilisée.';
    }

    if (lower.includes('role') && lower.includes('invalid')) {
      return 'Le rôle sélectionné est invalide.';
    }

  if (
    lower.includes('cin') &&
    (lower.includes('has already been taken') || lower.includes('unique') || lower.includes('duplicate'))
  ) {
    return 'Ce numéro CIN est déjà enregistré.';
  }

    return message; // Par défaut : retourner tel quel
  }
}
