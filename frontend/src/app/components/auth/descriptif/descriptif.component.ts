import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EcueService } from 'src/app/core/services/ecue.service';
import { AuthService } from 'src/app/core/services/auth-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-descriptif',
  templateUrl: './descriptif.component.html',
  styleUrls: ['./descriptif.component.css']
})
export class DescriptifComponent implements OnInit {
  ecue: any = {
    titre: '',
    ue: '',
    departement: '',
    filiere: '',
    semestre: null,
    niveau: null,
    hc: null,
    htd: null,
    htp: null,
    coef_ecu: null,
    coef_ue: null,
    credit_ecu: null,
    credit_ue: null,
    methode_eval: '',
    moyenne_formula: '',
    descriptifs: [{ contenu: '' }],
    objectifs: [{ contenu: '' }],
    prerequis: [{ contenu: '' }],
    commentaires: []
  };

  nouveauCommentaire: string = '';
   nomUtilisateur: string = '';

  constructor(
    private route: ActivatedRoute,
    private ecueService: EcueService,
    private authService: AuthService,
    private router: Router 
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
        this.authService.getUserInfo().subscribe({
      next: (user) => this.nomUtilisateur = user?.name || 'Moi',
      error: (err) => {
        console.error('Erreur récupération user', err);
        this.nomUtilisateur = 'Moi';
      }
    });
    if (id) {
      this.ecueService.getEcueDetails(id).subscribe({
        next: (data) => {
          // On merge les données reçues avec l'initialisation par défaut
          this.ecue = {
            ...this.ecue,
            ...data,
            descriptifs: data.descriptifs?.length
              ? data.descriptifs
              : [{ contenu: '' }],
            objectifs: data.objectifs?.length
              ? data.objectifs
              : [{ contenu: '' }],
            prerequis: data.prerequis?.length
              ? data.prerequis
              : [{ contenu: '' }],
              commentaires: data.commentaires || [] 
          };
          this.ecue.typeCours = data.type_enseignements?.includes('cours');
          this.ecue.typeTD = data.type_enseignements?.includes('td');
          this.ecue.typeTP = data.type_enseignements?.includes('tp');

        },
        error: (err) => {
          console.error('Erreur chargement ECUE', err);
        }
      });
    }
    
  }
    getRandomColor(): string {
    const colors = ['#5A8DEE', '#FF6B6B', '#39DA8A', '#FDAC41', '#6554C0'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getSelectedRegime(): string | null {
  const selected = document.querySelector<HTMLInputElement>('input[name="regime"]:checked');
  return selected ? selected.value : null;
}

  onSubmit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));

  // Construire les données à envoyer comme attendues par Laravel
  const payload = {
    titre: this.ecue.titre,
    departement: this.ecue.departement,
    hc: this.ecue.hc,
    htd: this.ecue.htd,
    htp: this.ecue.htp,
    coef_ecu: this.ecue.coef_ecu,
    coef_ue: this.ecue.coef_ue,
    credit_ecu: this.ecue.credit_ecu,
    credit_ue: this.ecue.credit_ue,
    methode_eval: this.ecue.methode_eval,
    moyenne_formula: this.ecue.moyenne_formula,
    regime: this.getSelectedRegime(),
    type_enseignements: this.getSelectedTypes(),
    niveau: this.ecue.niveau,
    semestre: this.ecue.semestre,
    descriptifs: this.ecue.descriptifs.map((d: any) => typeof d === 'string' ? d : d.contenu),
    objectifs: this.ecue.objectifs.map((o: any) => typeof o === 'string' ? o : o.contenu),
    prerequis: this.ecue.prerequis.map((p: any) => typeof p === 'string' ? p : p.contenu),
  };

 this.ecueService.updateEcueDetails(id, payload).subscribe({
    next: (res) => {
      Swal.fire({
        icon: 'success',
        title: 'Mise à jour réussie',
        text: 'Les détails de l’ECUE ont été mis à jour avec succès.',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
        position: 'top',
        customClass: {
           popup: 'custom-swal-popup',
           confirmButton: 'custom-swal-confirm-button'
        }
      }).then(() => {
          // ✅ redirection après confirmation / timer
          this.router.navigate(['/ecuesList']);
        });
      console.log('Réponse API:', res);
    },
    error: (err) => {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'La mise à jour a échoué. Veuillez réessayer.',
        confirmButtonText: 'OK',
        position: 'top',
        customClass: {
           popup: 'custom-swal-popup',
           confirmButton: 'custom-swal-confirm-button'
        }
      });
      console.error('Erreur de mise à jour:', err);
    }
  });
}

// Pour gérer les cases à cocher type d'enseignement
getSelectedTypes(): string[] {
  const selected: string[] = [];
  if (this.ecue.typeCours) selected.push('cours');
  if (this.ecue.typeTD) selected.push('td');
  if (this.ecue.typeTP) selected.push('tp');
  return selected;
}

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

        // Réinitialiser le textarea
        this.nouveauCommentaire = '';


      },
      error: (err) => {
        console.error('Erreur ajout commentaire', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible d’ajouter le commentaire.',
          position: 'top'
        });
      }
    });
  }


}
