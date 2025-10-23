import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EcueService } from 'src/app/core/services/ecue.service';

@Component({
  selector: 'app-validations-list',
  templateUrl: './validations-list.component.html',
  styleUrls: ['./validations-list.component.css']
})
export class ValidationsListComponent implements OnInit {
  ecues: any[] = [];
  loading = true;

  constructor(
    private ecueService: EcueService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchEcues();
  }

  fetchEcues(): void {
    this.ecueService.getEcuesByValidateur().subscribe({
      next: (data) => {
        // mapper les champs du backend vers ceux attendus par ton HTML
        this.ecues = data.map((e: any) => ({
          id: e.id,
          matiere: e.titre, // backend: titre
          filiere: e.code_filiere, // backend: code_filiere
          responsable: e.responsable_nom, // backend: responsable_nom
          date_update: e.derniere_mise_a_jour, // backend: derniere_mise_a_jour
          statut: this.formatStatut(e.statut) // harmonisation des labels
        }))
        .sort((a, b) => {
        const dateA = new Date(a.date_update).getTime();
        const dateB = new Date(b.date_update).getTime();
        return dateB - dateA;
      });
        
        this.loading = false;
        
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des ECUEs : ', err);
        this.loading = false;
      }
    });
  }

  // Harmoniser le statut pour correspondre au HTML
  formatStatut(statut: string): string {
    if (!statut) return 'En attente';
    switch (statut.toLowerCase()) {
      case 'validé': return 'Validé';
      case 'en attente': return 'En attente';
      case 'à revoir': return 'A revoir';
      default: return statut;
    }
  }

  openDescriptif(id: number): void {
    this.router.navigate(['/descriptifValidation', id]);
  }
}
