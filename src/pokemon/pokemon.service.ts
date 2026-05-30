import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Pokemon } from './entities/pokemon.entity';
import { isValidObjectId, Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PokemonService {

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>
  ){}

  async create(createPokemonDto: CreatePokemonDto) {
    createPokemonDto.name = createPokemonDto.name.toLowerCase();
    
    try {
      const pokemon = await this.pokemonModel.create(createPokemonDto);
      return pokemon;

    }catch (error) {
      if ((error as any).code === 11000) {
        throw new BadRequestException(`Pokemon already exists in the database ${JSON.stringify((error as any).keyValue)}`);
      }
      console.log(error);
      throw new BadRequestException(`Error creating pokemon - Check server logs`);
    }

  }



  findAll() {
    return `This action returns all pokemon`;
  }

  async findOne(id: string) {
    
    let pokemon: Pokemon | null = null;

    if (!isNaN(+id)) {
      pokemon = await this.pokemonModel.findOne({ no: +id });
    }

    // MongoID
    if (isValidObjectId(id)) {
      pokemon = await this.pokemonModel.findById(id);
    }
    // Name
    if(!pokemon){
      pokemon = await this.pokemonModel.findOne({ name: id.toLowerCase().trim() });
    }


    if (!pokemon) 
      throw new NotFoundException(`Pokemon with id, name or no "${id}" not found`);


    return pokemon;
  }

  update(id: string, updatePokemonDto: UpdatePokemonDto) {
    return `This action updates a #${id} pokemon`;
  }

  remove(id: string) {
    return `This action removes a #${id} pokemon`;
  }
}
