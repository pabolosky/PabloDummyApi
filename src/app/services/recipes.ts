import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Recipes } from '../models/recipes.model';

@Injectable({
  providedIn: 'root',
})
export class RecipesService {

  private apiUrl = 'https://dummyjson.com/recipes';

  constructor(private http: HttpClient) {}

  getRecipes(): Observable<{ recipes: Recipes[] }> {
    return this.http.get<{ recipes: Recipes[] }>(this.apiUrl);
  }

}
