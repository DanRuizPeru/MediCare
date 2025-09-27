import { Component, OnInit } from '@angular/core';
import{CommonModule} from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import {Patient} from '../../model/patient.entity';
import {PatientService} from '../../services/patient';
import {MatButtonModule} from '@angular/material/button';


@Component({
  selector: 'app-patient-information',
  imports: [CommonModule, MatCardModule, TranslateModule, MatButtonModule],
  standalone: true,
  templateUrl: './patient-information.html',
  styleUrl: './patient-information.css'
})
export class PatientInformation implements OnInit {
  patients: (Patient & { index?: number })[] = []; // variable local uqe alamacena pacientes


  constructor(private patientService: PatientService) {}// inicializa el servicio (injectable)
private getAllPatients(): void {
  this.patientService.getAll().subscribe({
    next: (response: Patient[]) => {
      console.log('service response', response);
      // añadir index sin cambiar el servicio
        this.patients = response.map((item, index) => ({ ...item, index }));
    },
    error: (err) => {
      console.error('Error cargando iniciativas:', err);
    }
  });
}

  ngOnInit() {
    console.log('InitiativeList ngOnInit');
    this.getAllPatients();
  }

  //remove this patient from local array
  removePatient(index: number): void {
    this.patients.splice(index, 1);
    // o también: this.patients = this.patients.filter((_, i) => i !== index);
  }

}
