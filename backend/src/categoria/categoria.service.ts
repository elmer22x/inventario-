import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { Subcategoria } from './entities/subcategoria.entity';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
    @InjectRepository(Subcategoria)
    private subcategoriaRepository: Repository<Subcategoria>,
  ) {}

  // Categorías
  findAllCategorias(): Promise<Categoria[]> {
    return this.categoriaRepository.find({ relations: ['subcategorias'] });
  }
   //agregado 
   async findOne(id: number): Promise<Categoria> {
    const categoria = await this.categoriaRepository.findOne({ where: { id }, relations: ['subcategorias'] });
    if (!categoria) throw new NotFoundException(`Categoría con id ${id} no encontrada`);
    return categoria;
  }
  //asta aqui 
  createCategoria(data: Partial<Categoria>): Promise<Categoria> {
    const categoria = this.categoriaRepository.create(data);
    return this.categoriaRepository.save(categoria);
  }

  //agregado 

  async updateCategoria(id: number, data: Partial<Categoria>): Promise<Categoria> {
    await this.categoriaRepository.update(id, data);
    return this.findOne(id);
  }

  async deleteCategoria(id: number): Promise<void> {
    await this.categoriaRepository.delete(id);
  }
//asta aqui 
  // Subcategorías
  findAllSubcategorias(): Promise<Subcategoria[]> {
    return this.subcategoriaRepository.find({ relations: ['categoria'] });
  }

  createSubcategoria(data: Partial<Subcategoria>): Promise<Subcategoria> {
    const subcategoria = this.subcategoriaRepository.create(data);
    return this.subcategoriaRepository.save(subcategoria);
  }

  
}