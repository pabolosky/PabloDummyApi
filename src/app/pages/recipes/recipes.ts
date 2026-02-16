import { Component, OnInit } from '@angular/core';
import { Recipes } from '../../models/recipes.model';
import { RecipesService } from '../../services/recipes';
import { CommonModule } from '@angular/common';
import { RecipeCardComponent } from '../../components/recipe-card/recipe-card';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule, RecipeCardComponent],
  templateUrl: './recipes.html',
})
export class RecipesComponent implements OnInit {
  recipes: Recipes[] = [];

  constructor(private recipesService: RecipesService) {}

  ngOnInit(): void {
    this.recipesService.getRecipes().subscribe(response => {
      this.recipes = response.recipes;
    });
  }
}

