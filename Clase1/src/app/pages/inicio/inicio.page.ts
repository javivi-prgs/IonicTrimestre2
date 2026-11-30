import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import {ApiOnePieceResponse, Datos} from "../../interfaz/onePiece.model";
import {OnepieceService} from "../../services/onepiece-service";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class InicioPage implements OnInit {

  private readonly OnepieceService: OnepieceService = inject(OnepieceService);
  seasons: WritableSignal<Datos[]> = signal <Datos[]>([]);

  private loadCars() {
    this.carService.getCars().subscribe({
      next: (res) => {
        this.cars.set(res.cars);
      },
      error: (err) => console.log(err),
    });
  }
}
  constructor() {}

  ngOnInit() {}
}
