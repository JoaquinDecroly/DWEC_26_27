import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';

@Component({
    imports: [ReactiveFormsModule, RouterLink],
    selector: 'app-series-form',
    styleUrl: './series-form.css',
    templateUrl: './series-form.html',
})
export class SeriesForm {

    serieForm: FormGroup;

    serieService = inject(SeriesService);
    activatedRoute = inject(ActivatedRoute);
    router = inject(Router);

    isNew: boolean;

    constructor() {
        this.isNew = true;
        this.serieForm = new FormGroup({
            id: new FormControl(null, []),
            title: new FormControl(null, [Validators.required]),
            creator: new FormControl(null, [Validators.required]),
            rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(10)]),
            dates: new FormControl(null, [Validators.required]),
            image: new FormControl(null, [Validators.required]),
            channel: new FormControl(null, [Validators.required]),
        }, []);
    }

    getDataForm() {
        let serie = this.serieForm.value as Iseries;
        if (this.isNew) {
            serie.id = -1;
            //Llamar al servicio para insertar
            this.serieService.insertSerie(serie);
        }
        else {
            //llamar al servicio para actualizar
            this.serieService.updateSerie(serie);
        }

        this.serieForm.reset();
        this.router.navigate(['series'])
    }


    //Para usarlo con observables
    // ngOnInit(): void {
    //     this.activatedRoute.params.subscribe((params: any) => {
    //         let _id: string = params._id;
    //         if (_id != undefined) {
    //             //pedir al servicio la serie _id
    //             this.isNew = false;
    //             let serie = signal<Iseries>({
    //                 _id : "",
    //                 id : -1,
    //                 title: "",
    //                 creator: "",
    //                 rating: -1,
    //                 dates: "",
    //                 image: "",
    //                 channel: ""
    //             });
    //             this.serieService.getSerieById(_id).subscribe((data: Iseries) => {
    //                 //Signal serie
    //                 serie.set(data);
    //                 //cargar formulario
    //                 this.serieForm = new FormGroup({
    //                     id: new FormControl(serie().id, []),
    //                     title: new FormControl(serie().title, [Validators.required]),
    //                     creator: new FormControl(serie().creator, [Validators.required]),
    //                     rating: new FormControl(serie().rating, [Validators.required, Validators.min(0), Validators.max(10)]),
    //                     dates: new FormControl(serie().dates, [Validators.required]),
    //                     image: new FormControl(serie().image, [Validators.required]),
    //                     channel: new FormControl(serie().channel, [Validators.required])
    //                 }, []);
    //                 console.log(serie);
    //             });

    //         }
    //     });
    // }

    //Para usarlo con promesas
     ngOnInit(): void {
        this.activatedRoute.params.subscribe(async (params: any) => {
            let _id: string = params._id;
            if (_id != undefined) {
                //pedir al servicio la serie _id
                this.isNew = false;
                let serie = signal<Iseries>({
                    _id : "",
                    id : -1,
                    title: "",
                    creator: "",
                    rating: -1,
                    dates: "",
                    image: "",
                    channel: ""
                });
                serie.set(await this.serieService.getSerieByIdPromise(_id));

                //cargar formulario
                    this.serieForm = new FormGroup({
                        id: new FormControl(serie().id, []),
                        title: new FormControl(serie().title, [Validators.required]),
                        creator: new FormControl(serie().creator, [Validators.required]),
                        rating: new FormControl(serie().rating, [Validators.required, Validators.min(0), Validators.max(10)]),
                        dates: new FormControl(serie().dates, [Validators.required]),
                        image: new FormControl(serie().image, [Validators.required]),
                        channel: new FormControl(serie().channel, [Validators.required])
                    }, []);

            }
        });
    }


}
