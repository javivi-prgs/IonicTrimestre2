import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader, IonItem,
  IonLabel,
  IonList,
  IonRefresher,
  IonRefresherContent, IonSkeletonText,
  IonToolbar
} from '@ionic/angular';
import {ApiOnePieceResponse, Datos} from "../../interfaz/onePiece.model";
import {OnepieceService} from "../../services/onepiece-service";
import {timeout} from "rxjs";
import module

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [IonContent, IonHeader, IonToolbar, CommonModule, FormsModule, IonList, IonLabel, IonRefresher, IonRefresherContent, IonItem, IonSkeletonText],
})
export class InicioPage implements OnInit {

  private readonly OnepieceService: OnepieceService = inject(OnepieceService);
  seasons: WritableSignal<Datos[]>= signal <Datos[]>([]);
  items: WritableSignal<any> = signal <any[]>([]);
  skeleton: WritableSignal<boolean> = signal<boolean>(false);
  constructor() {}

  ngOnInit() {
  this.loadSeasons();
    }
  private loadSeasons(){
    this.OnepieceService.getAllSeason().subscribe({
      next: (res:ApiOnePieceResponse)=>{
      },
      error: (err:any)=>{
        console.log(err);
      }
    })
  }

  protected doRefresh(event: any) {
    setTimeout(() => {
       this.items.update(data=>[...data, Array(20)]);
       this.skeleton.set(true);
       event.target.complete();

    }, 1500);
    this.skeleton.set(false);
  }

  protected readonly sea = module
}

