import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("jugadores")
export class Jugadore {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    nombre:string;

    @Column()
    posicion:string;

    @Column()
    numero:number;
}
