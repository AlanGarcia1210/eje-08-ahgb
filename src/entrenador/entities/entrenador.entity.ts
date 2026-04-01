import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("entrenadores")
export class Entrenador {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    nombre:string;

    @Column()
    especialidad:string;

    @Column()
    telefono:string;
}
