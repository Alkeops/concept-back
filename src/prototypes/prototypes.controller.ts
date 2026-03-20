import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Res,
  UseInterceptors,
  UploadedFiles,
  Query,
  NotFoundException,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import * as path from 'path';
import * as fs from 'fs-extra';
import { PrototypesService } from './prototypes.service.js';

@Controller('prototypes')
export class PrototypesController {
  constructor(private readonly prototypesService: PrototypesService) {}

  @Get()
  listPrototypes() {
    return this.prototypesService.listPrototypes();
  }

  @Get(':name/download')
  async downloadPrototype(
    @Param('name') name: string,
    @Res() res: Response,
  ) {
    res.set({
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${name}.zip"`,
    });
    await this.prototypesService.streamDownloadZip(name, res);
  }

  @Get(':name/files/*path')
  async getFile(
    @Param('name') name: string,
    @Param('path') filePath: string | string[],
    @Res() res: Response,
  ) {
    const buildDir = this.prototypesService.getBuildPath(name);
    const resolvedPath = Array.isArray(filePath) ? filePath.join('/') : filePath;
    const fullPath = path.join(buildDir, resolvedPath);

    if (!(await fs.pathExists(fullPath))) {
      throw new NotFoundException('Archivo no encontrado');
    }

    if (resolvedPath === 'index.html') {
      let html = await fs.readFile(fullPath, 'utf-8');
      const baseUrl = `/prototypes/${name}/files/`;
      html = html.replace(/(src|href)="\/(?!\/)/g, `$1="${baseUrl}`);
      res.type('html').send(html);
      return;
    }

    res.sendFile(fullPath);
  }

  @Get(':name')
  getPrototype(@Param('name') name: string) {
    return this.prototypesService.getPrototype(name);
  }

  @Post()
  @UseInterceptors(FilesInterceptor('files'))
  async uploadPrototype(
    @UploadedFiles() files: Express.Multer.File[],
    @Query('name') name: string,
  ) {
    const isZip =
      files.length === 1 &&
      (files[0].mimetype === 'application/zip' ||
        files[0].originalname.endsWith('.zip'));

    return this.prototypesService.buildPrototype(name, files, isZip);
  }

  @Delete(':name')
  async deletePrototype(@Param('name') name: string) {
    await this.prototypesService.deletePrototype(name);
    return { deleted: true };
  }
}
