import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import * as path from 'path';
import * as fs from 'fs-extra';
import AdmZip from 'adm-zip';
import archiver from 'archiver';
import { execSync } from 'child_process';
import type { PrototypeMeta } from './interfaces/prototype-meta.interface.js';
import type { Writable } from 'stream';

@Injectable()
export class PrototypesService {
  private readonly logger = new Logger(PrototypesService.name);
  private readonly tmpDir = path.resolve(__dirname, '..', '..', 'tmp');
  private readonly boilerplateDir = path.resolve(__dirname, '..', '..', 'boilerplate');
  private buildQueue: Promise<void> = Promise.resolve();

  async listPrototypes(): Promise<PrototypeMeta[]> {
    if (!(await fs.pathExists(this.tmpDir))) return [];

    const entries = await fs.readdir(this.tmpDir, { withFileTypes: true });
    const metas: PrototypeMeta[] = [];

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const metaPath = path.join(this.tmpDir, entry.name, 'meta.json');
      if (await fs.pathExists(metaPath)) {
        metas.push(await fs.readJson(metaPath) as PrototypeMeta);
      }
    }

    return metas.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async getPrototype(name: string): Promise<PrototypeMeta> {
    const metaPath = path.join(this.tmpDir, name, 'meta.json');
    if (!(await fs.pathExists(metaPath))) {
      throw new NotFoundException(`Prototipo "${name}" no encontrado`);
    }
    return fs.readJson(metaPath) as Promise<PrototypeMeta>;
  }

  getBuildPath(name: string): string {
    return path.join(this.tmpDir, name, 'build');
  }

  async buildPrototype(
    name: string,
    files: Express.Multer.File[],
    isZip: boolean,
  ): Promise<PrototypeMeta> {
    const protoDir = path.join(this.tmpDir, name);
    const prototypeDir = path.join(protoDir, 'prototype');
    const metaPath = path.join(protoDir, 'meta.json');

    const existingMeta = (await fs.pathExists(metaPath))
      ? (await fs.readJson(metaPath) as PrototypeMeta)
      : null;

    await fs.remove(protoDir);
    await fs.ensureDir(prototypeDir);

    const now = new Date().toISOString();
    const meta: PrototypeMeta = {
      name,
      createdAt: existingMeta?.createdAt ?? now,
      updatedAt: now,
      status: 'building',
    };
    await fs.writeJson(metaPath, meta);

    if (isZip) {
      const zip = new AdmZip(files[0].buffer);
      zip.extractAllTo(prototypeDir, true);
    } else {
      for (const file of files) {
        const filePath = path.join(prototypeDir, file.originalname);
        await fs.ensureDir(path.dirname(filePath));
        await fs.writeFile(filePath, file.buffer);
      }
    }

    this.buildQueue = this.buildQueue.then(() =>
      this.executeBuild(name).catch(() => {}),
    );

    return meta;
  }

  private async executeBuild(name: string): Promise<void> {
    const protoDir = path.join(this.tmpDir, name);
    const metaPath = path.join(protoDir, 'meta.json');
    const tempBuildDir = path.join(this.tmpDir, `_build_${name}_${Date.now()}`);

    try {
      await fs.copy(this.boilerplateDir, tempBuildDir, {
        filter: (src: string) => !src.includes('node_modules'),
      });

      await fs.symlink(
        path.join(this.boilerplateDir, 'node_modules'),
        path.join(tempBuildDir, 'node_modules'),
      );

      await fs.copy(
        path.join(protoDir, 'prototype'),
        path.join(tempBuildDir, 'src', 'prototype'),
      );

      execSync('npx vite build', {
        cwd: tempBuildDir,
        stdio: 'pipe',
        timeout: 120_000,
      });

      await fs.remove(path.join(protoDir, 'build'));
      await fs.move(path.join(tempBuildDir, 'build'), path.join(protoDir, 'build'));

      const meta = await fs.readJson(metaPath) as PrototypeMeta;
      meta.status = 'ready';
      meta.updatedAt = new Date().toISOString();
      await fs.writeJson(metaPath, meta);

      this.logger.log(`Build completado: ${name}`);
    } catch (error) {
      this.logger.error(`Build fallido: ${name}`, (error as Error).message);
      if (await fs.pathExists(metaPath)) {
        const meta = await fs.readJson(metaPath) as PrototypeMeta;
        meta.status = 'error';
        meta.updatedAt = new Date().toISOString();
        await fs.writeJson(metaPath, meta);
      }
    } finally {
      await fs.remove(tempBuildDir);
    }
  }

  async streamDownloadZip(name: string, output: Writable): Promise<void> {
    const protoDir = path.join(this.tmpDir, name);
    const metaPath = path.join(protoDir, 'meta.json');

    if (!(await fs.pathExists(metaPath))) {
      throw new NotFoundException(`Prototipo "${name}" no encontrado`);
    }

    const archive = archiver('zip', { zlib: { level: 6 } });
    archive.pipe(output);

    archive.directory(this.boilerplateDir, false, (entry: archiver.EntryData) => {
      if (
        entry.name === 'node_modules' ||
        entry.name.startsWith('node_modules/') ||
        entry.name === 'build' ||
        entry.name.startsWith('build/') ||
        entry.name === 'src/prototype' ||
        entry.name.startsWith('src/prototype/')
      ) {
        return false;
      }
      return entry;
    });

    archive.directory(path.join(protoDir, 'prototype'), 'src/prototype');

    await archive.finalize();
  }

  async deletePrototype(name: string): Promise<void> {
    const protoDir = path.join(this.tmpDir, name);
    if (!(await fs.pathExists(protoDir))) {
      throw new NotFoundException(`Prototipo "${name}" no encontrado`);
    }
    await fs.remove(protoDir);
  }
}
