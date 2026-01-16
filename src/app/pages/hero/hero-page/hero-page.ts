import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-page',
  imports: [RouterLink],
  templateUrl: './hero-page.html',
  styleUrl: './hero-page.scss',
})
export class HeroPage {
  protected readonly name = signal("Ironman")
  protected readonly age = signal(45)

  protected getHeroDescription() {
    return `${this.name()} - ${this.age()}`
  }

  protected changeHero() {
    this.name.set("Spiderman")
    this.age.set(22)
  }

  protected resetForm() {
    this.name.set("Ironman")
    this.age.set(45)
  }

  protected changeAge() {
    this.age.set(60)
  }

  protected upperCaseName() {
    this.name.update(name => name.toLocaleUpperCase())
  }

  protected capitalizeName() {
    this.name.update(name => {
      const lowerCaseName = name.toLocaleLowerCase()
      return lowerCaseName.charAt(0).toUpperCase() + lowerCaseName.slice(1);
    })
  }
}
