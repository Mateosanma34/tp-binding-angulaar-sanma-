import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
nombre: string = 'Tu Nombre';
usuario: string = '@tu_usuario';
bio: string = 'Estudiante de desarrollo web · CET N° 30';
urlFoto: string = 'https://picsum.photos/seed/perfil/120/120';
seguidores: number = 842;
seguidos: number = 153;
estaOnline: boolean = true;
siguiendo: boolean = false;
// Método para el botón seguir
toggleSeguir(): void {
this.siguiendo = !this.siguiendo;
if (this.siguiendo) {
this.seguidores++;
} else {
this.seguidores--;
}
}
// Método para cambiar el estado online
toggleOnline(): void {
this.estaOnline = !this.estaOnline;
}

}
