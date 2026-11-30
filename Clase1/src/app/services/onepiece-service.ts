import {inject, Service} from '@angular/core';
import {Observable} from "rxjs";
import {ApiOnePieceResponse} from "../interfaz/onePiece.model";
import {environment} from "../../environments/environment";
import {HttpClient} from "@angular/common/http";

@Service()
export class OnepieceService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getAllSeason(): Observable<ApiOnePieceResponse>{
    return this.httpClient.get<ApiOnePieceResponse>(
      environment.BASEURL + "/seasons"
    )
  }

  getSeason(id: string): Observable<ApiOnePieceResponse>{
    return this.httpClient.get<ApiOnePieceResponse>(
      environment.BASEURL + "/season/"+ id
    )
  }

  getEpisode(numero: Number): Observable<ApiOnePieceResponse>{
    return this.httpClient.get<ApiOnePieceResponse>(
      environment.BASEURL + "/number/"+ numero
    )
  }
}




