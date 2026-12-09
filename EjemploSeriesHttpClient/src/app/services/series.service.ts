import { inject, Service, signal } from '@angular/core';
import { Iseries } from '../interfaces/iseries.interface';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, lastValueFrom, Observable } from 'rxjs';

@Service()
export class SeriesService {

    //private arrSeries = signal<Iseries[]>([]);

    private httpClient = inject(HttpClient);
    private baseUrl: string = 'https://peticiones.online/api/series';


    getAllSeries(): Observable<Iseries[]> {
        return this.httpClient.get<Iseries[]>(this.baseUrl); //Observable
    }

    getAllSeriesPromise(): Promise<Iseries[]>{
        //Conversion de Observable a promesa
        return lastValueFrom(this.httpClient.get<Iseries[]>(this.baseUrl));
    }


    //metodo para obtener serie por _id
    getSerieById(_id: string) : Observable<Iseries> {
        return this.httpClient.get<Iseries>(this.baseUrl + '/' + _id); //`${this.baseUrl}/${_id}`
    }
    getSerieByIdPromise(_id: string) : Promise<Iseries>{
        return lastValueFrom(this.httpClient.get<Iseries>(this.baseUrl + '/' + _id));
    }


    //metodos para insertar
    insertSerie(serie: Iseries) : void {

    }

    //metodo para actualizar
    updateSerie(serie: Iseries) : void {


    }

    deleteSerie(serie: Iseries) : void {


    }

    deleteByTitle(serie: string) {
        
    }
    







}



