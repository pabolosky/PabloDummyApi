import { Component, Input } from '@angular/core';
import { Recipes } from '../../models/recipes.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-card.html',
})
export class RecipeCardComponent {

  @Input() recipe!: Recipes;

}
