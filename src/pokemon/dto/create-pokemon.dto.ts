import { IsInt, IsString, IsPositive, Min, MinLength } from "class-validator";


export class CreatePokemonDto {

    //IS INT, IS POSITIVE, MIN 1
    @IsInt()
    @IsPositive()
    @Min(1)
    no!: number;

    
    //ISstring, min length 1
    @IsString()
    @MinLength(1)
    name!: string;


}
