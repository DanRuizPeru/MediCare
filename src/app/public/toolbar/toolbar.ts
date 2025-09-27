import { Component } from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {LanguageSwitcher} from '../../shared/components/language-switcher/language-switcher';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-toolbar',
  imports: [LanguageSwitcher,MatToolbarModule, TranslateModule],
  standalone: true,
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css'
})
export class Toolbar {

}
