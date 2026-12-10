import { Component, inject, signal } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';
import { SeriesCard } from '../../components/series-card/series-card';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
    imports: [SeriesCard],
    selector: 'app-series-list',
    styleUrl: './series-list.css',
    templateUrl: './series-list.html',
})
export class SeriesList {
    seriesService = inject(SeriesService);

    //private arrSeries = signal<Iseries[]>([]);

    // Hace la petición al crear el componente y expone value(), isLoading(), error()...
    series = rxResource({
        stream: () => this.seriesService.getAllSeries(),
    });

    constructor() {
        
    }

    //Con observables
    // ngOnInit(): void {
    //     this.seriesService.getAllSeries().subscribe((data: Iseries[]) => {
    //         this.arrSeries.set(data);
    //     });
    // }

    //Con promesas
    // async ngOnInit(): Promise<void> {
    //     let arrSeriesAux : Iseries [] = await this.seriesService.getAllSeriesPromise();
    //     this.arrSeries.set(arrSeriesAux);
    // }
}
