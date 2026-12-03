import {Injectable, NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {CreateSkillInput, UpdateSkillInput} from "./dto/skill.input";

@Injectable()
export class SkillsService {
  constructor(private readonly prisma: PrismaService) {}
  findByProfile(profileId: string) {
    return this.prisma.skill.findMany({ where: { profileId }, orderBy: [{ category: 'asc' }, { name: 'asc' }] });
  }

  create(profileId: string, input: CreateSkillInput) {
    return this.prisma.skill.create({ data: { ...input, profileId } });
  }

  async update(id: string, input: UpdateSkillInput) {
    await this.itemExists(id);
    return this.prisma.skill.update({ where: { id }, data: input });
  }

  async remove(id: string) {
    await this.itemExists(id);
    return this.prisma.skill.delete({ where: { id } });
  }

  private async itemExists(id: string) {
    const item = await this.prisma.skill.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Skill ${id} not found`);
  }
}
