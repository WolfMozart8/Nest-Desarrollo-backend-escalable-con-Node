import { BadRequestException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import {v4 as uuid} from 'uuid';
import { Car } from './interfaces/car.interface';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto';

@Injectable()
export class CarsService {
    private cars: Car[] = [
        {
            id: uuid(), 
            brand: 'Toyota',
            model: 'Corolla',
        },
        {
            id: uuid(), 
            brand: 'Honda',
            model: 'Civic',
        },
        {
            id: uuid(),
            brand: 'Ford',
            model: 'Mustang',
        }
    ];

    findAll() {
        return this.cars;
    }

    findOneById(id: string) {
        const car = this.cars.find(car => car.id === id);

        if (!car) throw new NotFoundException(`Car with id ${id} not found`);
        return car;
    }

    create (createCarDto: CreateCarDto) {
        const car: Car = {
            id: uuid(),
            ...createCarDto
        }

        this.cars.push(car);

        return car;
    }

    update (id: string, updateCarDto: UpdateCarDto) {
        // Si no encuentra el car, el mismo método lanzará error 
        let carDB = this.findOneById(id);

        // validación extra, no es necesario
        if (updateCarDto.id && updateCarDto.id !== id){
            throw new BadRequestException('Car id is not valid inside body');
        }

        this.cars = this.cars.map(car => {

            if (car.id === id) {
                carDB = {...carDB, ...updateCarDto, id};
                return carDB;
            }

            return car;

        })

        return carDB;
    }

    delete (id: string) {
        const car = this.findOneById(id);
        this.cars = this.cars.filter(car => car.id !== id);
    }
    
    // MI INTENTO
    // delete (id: string) {

    //     let carDB = this.cars.find(car => car.id === id);

    //     if (!carDB) throw new NotFoundException();

    //     this.cars = this.cars.filter(car => car.id !== id);

    //     return HttpStatus.OK;
    // }
}
