import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SeriesService } from '../../services/series.service';
import { Iseries } from '../../interfaces/iseries.interface';
import { rxResource } from '@angular/core/rxjs-interop';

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

    isNew = computed(() => !this._id());
    _id = input<string>();

    // Si id() es undefined (ruta /nueva) el resource queda inactivo y no hace petición
    serie = rxResource({
        params: () => this._id(),
        stream: ({ params: _id }) => this.serieService.getSerieById(_id),
    });



    constructor() {

        this.serieForm = new FormGroup({
            _id: new FormControl(null, []),
            id: new FormControl(null, []),
            title: new FormControl(null, [Validators.required]),
            creator: new FormControl(null, [Validators.required]),
            rating: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(10)]),
            dates: new FormControl(null, [Validators.required]),
            image: new FormControl(null, [Validators.required]),
            channel: new FormControl(null, [Validators.required]),
        }, []);

        // Puente signal → Reactive Form: cuando llega la serie, rellena el formulario
        effect(() => {
            const s = this.serie.value();
            if (s) {
                //cargar formulario
                this.serieForm.patchValue(s);           
            }
        });
    }

    getDataForm() {
        let serie = this.serieForm.value as Iseries;
        if (this.isNew()) {
            serie.id = -1;
            //Llamar al servicio para insertar
            this.serieService.insertSerie(serie).subscribe({
                next: (respuesta) => {
                    console.log('Serie insertada correctamente: ' + respuesta._id);
                },
                error: (err) => {
                    console.log(err.message);
                }
            });
        }
        else {
            //llamar al servicio para actualizar
            this.serieService.updateSerie(serie).subscribe({
                next: (respuesta) => {
                    console.log('Serie actualizada correctamente: ' + respuesta._id);
                },
                error: (err) => {
                    console.log(err.message);
                }
            });
        }

        this.serieForm.reset();
        this.router.navigate(['series'])
    }


}
