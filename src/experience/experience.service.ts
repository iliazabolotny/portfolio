import {Injectable, NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {CreateExperienceInput, UpdateExperienceInput} from "./dto/experience.input";
@Injectable()
export class ExperienceService {
  constructor(private readonly prisma: PrismaService) {}
  findByProfile(profileId: string) { return this.prisma.experience.findMany({ where: { profileId }, orderBy: { startDate: 'desc' } }); }

  create(profileId: string, input: CreateExperienceInput) {
    return this.prisma.experience.create({ data: { ...input, profileId } });
  }

  async update(id: string, input: UpdateExperienceInput) {
    await this.ensureExists(id);
    return this.prisma.experience.update({ where: { id }, data: input });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    return this.prisma.experience.delete({ where: { id } });
  }

  private async ensureExists(id: string) {
    const item = await this.prisma.experience.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`This experience was not found ${id}`);
  }
}
