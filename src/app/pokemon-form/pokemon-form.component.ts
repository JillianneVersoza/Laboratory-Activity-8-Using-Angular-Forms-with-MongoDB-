import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PokemonService } from '../pokemon.service'; // Updated path

@Component({
  selector: 'app-pokemon-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './pokemon-form.component.html',
  styleUrl: './pokemon-form.component.css',
})
export class PokemonFormComponent {
  private formBuilder = inject(FormBuilder);
  pokemonService = inject(PokemonService); // Matches the class name

  form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    type: ['', Validators.required],
    level: [1, [Validators.required, Validators.min(1)]],
    nature: ['', Validators.required],
  });

  submit() {
    if (this.form.valid) {
      this.pokemonService.savePokemon(this.form.getRawValue()).subscribe(() => {
        this.pokemonService.fetchPokemon(); 
        this.form.reset();
        console.log("Pokemon saved successfully!");
      });
    }
  }
}