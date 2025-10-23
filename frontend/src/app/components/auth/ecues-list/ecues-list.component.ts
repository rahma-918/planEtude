import { Component, OnInit } from '@angular/core';
import { EcueService } from 'src/app/core/services/ecue.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ecues-list',
  templateUrl: './ecues-list.component.html',
  styleUrls: ['./ecues-list.component.css']
})
export class EcuesListComponent implements OnInit {
  ecues: any[] = [];

   constructor(
    private ecueService: EcueService,
    private router: Router 
  ) {}

  ngOnInit(): void {
    this.ecueService.getEcuesByResponsable().subscribe({
      next: (data) => {
        this.ecues = data.map(e => ({
          id: e.id,
          matiere: e.titre,
          filiere: e.code_filiere,
           validateurs: Array.isArray(e.validateurs) ? e.validateurs : [],
           date_update: e.derniere_mise_a_jour,
          statut: this.formatStatut(e.statut)
        }))
        .sort((a, b) => {
        const dateA = new Date(a.date_update).getTime();
        const dateB = new Date(b.date_update).getTime();
        return dateB - dateA;
      });

      
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des ECUEs', err);
      }
    });
  }

  formatStatut(statut: string): string {
    switch (statut.toLowerCase()) {
      case 'validé': return 'Validé';
      case 'en attente': return 'En attente';
      case 'à revoir': return 'A revoir';
      default: return statut;
    }
  }
    openDescriptif(ecueId: number) {
    this.router.navigate(['/descriptif', ecueId]);
  }
}
