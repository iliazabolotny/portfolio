import {Injectable, NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {CreateProjectInput, UpdateProjectInput} from "./dto/project.input";
@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}
  findByProfile(profileId: string) {
    return this.prisma.project.findMany({ where: { profileId }, orderBy: [{ featured: 'desc' }, { name: 'asc' }] });
  }

  create(profileId: string, input: CreateProjectInput) {
    return this.prisma.project.create({ data: { ...input, profileId } });
  }

  async update(id: string, input: UpdateProjectInput) {
    await this.itemExists(id);
    return this.prisma.project.update({ where: { id }, data: input });
  }

  async remove(id: string) {
    await this.itemExists(id);
    return this.prisma.project.delete({ where: { id } });
  }

  private async itemExists(id: string) {
    const item = await this.prisma.project.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Project ${id} not found`);
  }
}
