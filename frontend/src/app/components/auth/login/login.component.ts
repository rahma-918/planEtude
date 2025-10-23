import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth-service.service';
import { AuthResponse } from 'src/app/core/models/auth.response.model';

// ✅ Interface pour typer la réponse
interface Role {
  id: number;
  name: string;
  label: string;
}

interface UserInfo {
  id: number;
  cin: string;
  name: string;
  email: string;
  role: Role | null; // role peut être null
}

interface LoginResponse {
  status: string;
  token: string;
  user_info: UserInfo;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  message: string = '';

  loginForm = new FormGroup({
    email: new FormControl(''),
    password: new FormControl(''),
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

login() {
    const email = (this.loginForm.value.email || '').toString().trim();
    const password = (this.loginForm.value.password || '').toString().trim();

    if (!email || !password) {
        this.message = 'Veuillez remplir tous les champs.';
        return;
    }

    this.authService.login(email, password).subscribe(
        (response: any) => {
            if (response && response.status === 'success') {
                // Sauvegarde du token et des infos utilisateur
                localStorage.setItem('token', response.token || '');
                localStorage.setItem('user', JSON.stringify(response.user_info));

                // Récupération du rôle en toute sécurité
                const roleName = response.user_info?.role?.name?.toLowerCase() || '';
                
                // Redirection selon le rôle
                if (roleName === 'responsable') {
                    this.router.navigate(['/ecuesList']);
                } else if (roleName === 'validateur') {
                    this.router.navigate(['/validationsList']);
                } else {
                    this.router.navigate(['/dashboard']);
                }
            } else {
                this.message = 'Email ou mot de passe incorrect';
            }
        },
        (err) => {
            console.error('Erreur login:', err);
            this.message = err?.error?.message || 'Erreur de connexion. Vérifiez vos identifiants.';
        }
    );
}
}
