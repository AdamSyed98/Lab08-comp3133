import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RemoveSpacesPipe } from './remove-spaces.pipe';
import { InputFormatDirective } from './input-format.directive';

interface Hero {
  id: number;
  name: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RemoveSpacesPipe, InputFormatDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Lab 08 - Angular Data Binding & Directives';

  heroes: Hero[] = [
    { id: 1, name: 'Spider-Man' },
    { id: 2, name: 'Iron-Man' },
    { id: 3, name: 'Dr.-Strange' },
    { id: 4, name: 'Ant-Man' },
    { id: 5, name: 'Black-Widow' }
  ];
}