// descriptifValidation.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router  } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EcueService } from 'src/app/core/services/ecue.service';
import { AuthService } from 'src/app/core/services/auth-service.service';

@Component({
  selector: 'app-descriptif-validation',
  templateUrl: './descriptif-validation.component.html',
  styleUrls: ['./descriptif-validation.component.css']
})
export class DescriptifValidationComponent implements OnInit {

  ecueId!: number;
  ecue: any;
  loading: boolean = false;
  nouveauCommentaire: string = '';
  nomUtilisateur: string = '';

  constructor(
    private route: ActivatedRoute,
    private ecueService: EcueService,
    private toastr: ToastrService,
     private router: Router ,
    private authService: AuthService
  ) {}


  ngOnInit(): void {
    this.ecueId = Number(this.route.snapshot.paramMap.get('id'));
    this.authService.getUserInfo().subscribe({
      next: (user) => this.nomUtilisateur = user?.name || 'Moi',
      error: (err) => {
        console.error('Erreur récupération user', err);
        this.nomUtilisateur = 'Moi';
      }
    });
    this.getEcueDetails();
  }

  // Charger les détails de l’ECUE
  getEcueDetails(): void {
    this.loading = true;
    this.ecueService.getEcueDetails(this.ecueId).subscribe({
      next: (data) => {
        this.ecue = data;
        this.loading = false;
      },
      error: () => {
        this.toastr.error("Impossible de charger les détails de l'ECUE.");
        this.loading = false;
      }
    });
  }

  // Valider l’ECUE
  validerEcue(): void {
    this.ecueService.validerEcue(this.ecueId).subscribe({
      next: () => {
        this.toastr.success("ECUE validée avec succès.");
         this.router.navigate(['/validationsList']);
      },
      error: () => {
        this.toastr.error("Erreur lors de la validation de l'ECUE.");
      }
    });
  }

  // Ajouter un commentaire
  ajouterCommentaire() {
      if (!this.nouveauCommentaire.trim()) return;
  
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.ecueService.ajouterCommentaire(id, { contenu: this.nouveauCommentaire }).subscribe({
        next: (res) => {
          // Ajouter le nouveau commentaire directement dans la liste pour l'affichage immédiat
          this.ecue.commentaires.push({
            id: res.commentaire.id,
            contenu: res.commentaire.contenu,
            auteur: this.nomUtilisateur,
            date: new Date().toISOString()
          });

                if (res.nouveau_statut) {
        this.ecue.statut = res.nouveau_statut;
      }
  
          // Réinitialiser le textarea
          this.nouveauCommentaire = '';
  
  
        },
      error: () => {
        this.toastr.error("Erreur lors de l'ajout du commentaire.");
      }
      });
    }

  getRandomColor(): string {
  const colors = ['#FFB6C1', '#87CEFA', '#90EE90', '#FFD700', '#FFA07A', '#9370DB'];
  return colors[Math.floor(Math.random() * colors.length)];
}

getInitials(name: string): string {
  if (!name) return '?';
  return name.split(' ').map(part => part[0]).join('').toUpperCase();
}

}
