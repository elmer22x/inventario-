import { Controller, Get, Post, Body, Param, Put, Delete} from '@nestjs/common'; //agregados Put y Delete
import { CategoriaService } from './categoria.service';
import { Categoria } from './entities/categoria.entity';
import { Subcategoria } from './entities/subcategoria.entity';

@Controller('categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Get()
  findAll(): Promise<Categoria[]> {
    return this.categoriaService.findAllCategorias();
  }

  @Post()
  create(@Body() data: Partial<Categoria>): Promise<Categoria> {
    return this.categoriaService.createCategoria(data);
  }
  //agregado
@Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Categoria>): Promise<Categoria> {
    return this.categoriaService.updateCategoria(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.categoriaService.deleteCategoria(+id);
  }

   //asta aqui
  @Get('subcategorias')
  findAllSubcategorias(): Promise<Subcategoria[]> {
    return this.categoriaService.findAllSubcategorias();
  }

  @Post('subcategorias')
  createSubcategoria(@Body() data: Partial<Subcategoria>): Promise<Subcategoria> {
    return this.categoriaService.createSubcategoria(data);
  }
}