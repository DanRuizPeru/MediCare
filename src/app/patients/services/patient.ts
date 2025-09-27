import { Injectable } from '@angular/core';
import {map, Observable} from 'rxjs';
import {Base} from '../../shared/services/base';
import {Patient} from '../model/patient.entity';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PatientService extends Base<Patient[]>{
  constructor(http: HttpClient) {
    super(http);
    this.resourceEndpoint = '/?results=10';
  }
  override getAll(): Observable<Patient[]> {
    return super.getAll().pipe(
      map((response: any) => response.results as Patient[])
    );
  }
}
