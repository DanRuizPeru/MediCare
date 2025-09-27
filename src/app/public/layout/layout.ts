import { Component } from '@angular/core';
import {Toolbar} from '../toolbar/toolbar';
import {Footer} from '../footer/footer';
import {PatientInformation} from '../../patients/components/patient-information/patient-information';

@Component({
  selector: 'app-layout',
  imports: [Toolbar, Footer, PatientInformation],
  standalone: true,
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

}
