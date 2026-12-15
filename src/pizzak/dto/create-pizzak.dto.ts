import { IsBoolean, IsEnum, IsInt, IsString, Min, MinLength } from "class-validator";
import { Pizzafeltet } from "../../generated/prisma/enums.js";
import { isFloat16Array } from "util/types";

export class CreatePizzakDto {

    @IsString()
    @MinLength(4)
    name: string

    @IsInt()
    @Min(0)
    ar: number

    @IsBoolean()
    vegan: boolean

    @IsEnum(Pizzafeltet)
    feltet: Pizzafeltet

    @IsInt()
    meret: number
    
    ertekeles: number

}
