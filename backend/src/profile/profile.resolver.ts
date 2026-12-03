import {Resolver, Query, Mutation, Args, ID, ResolveField, Parent} from '@nestjs/graphql';
import { ProfileService } from './profile.service';
import { Profile } from './models/profile.model';
import { ExperienceService } from '../experience/experience.service';
import {Experience} from "../experience/models/experience.model";
import {CreateExperienceInput, UpdateExperienceInput} from "../experience/dto/experience.input";
import {Project} from "../projects/models/project.model";
import {CreateProjectInput, UpdateProjectInput} from "../projects/dto/project.input";
import {ProjectsService} from "../projects/projects.service";
import {Skill} from "../skills/models/skill.model";
import {SkillsService} from "../skills/skills.service";
import {CreateSkillInput, UpdateSkillInput} from "../skills/dto/skill.input";

@Resolver(() => Profile)
export class ProfileResolver {
  constructor(
    private readonly profiles: ProfileService,
    private readonly experience: ExperienceService,
    private readonly projects: ProjectsService,
    private readonly skills: SkillsService
  ) {}

  @Query(() => Profile, { name: 'profile'})
  profile() {
     return this.profiles.getProfile(); 
  }

  @ResolveField(() => [Skill], { name: 'skills' })
  skillsList(@Parent() profile: Profile) { return this.skills.findByProfile(profile.id); }

  @ResolveField(() => [Experience], { name: 'experience' })
  experienceList(@Parent() profile: Profile) { return this.experience.findByProfile(profile.id); }

  @ResolveField(() => [Project], { name: 'projects' })
  projectsList(@Parent() profile: Profile) { return this.projects.findByProfile(profile.id); }

  @Mutation(() => Experience)
  async createExperience(@Args('createExperienceInput') input: CreateExperienceInput) {
    const profile = await this.profiles.getProfile();
    return this.experience.create(profile.id, input);
  }

  @Mutation(() => Experience)
  updateExperience(
      @Args('id', { type: () => ID }) id: string,
      @Args('updateExperienceInput') input: UpdateExperienceInput,
  ) {
    return this.experience.update(id, input);
  }

  @Mutation(() => Experience)
  deleteExperience(@Args('id', { type: () => ID }) id: string) {
    return this.experience.remove(id);
  }

  @Mutation(() => Project)
  async createProject(@Args('input') input: CreateProjectInput) {
    const profile = await this.profiles.getProfile();
    return this.projects.create(profile.id, input);
  }

  @Mutation(() => Project)
  updateProject(
      @Args('id', { type: () => ID }) id: string,
      @Args('updateProjectInput') input: UpdateProjectInput,
  ) {
    return this.projects.update(id, input);
  }

  @Mutation(() => Project)
  deleteProject(@Args('id', { type: () => ID }) id: string) {
    return this.projects.remove(id);
  }

  @Mutation(() => Skill)
  async createSkill(@Args('createSkillInput') input: CreateSkillInput) {
    const profile = await this.profiles.getProfile();
    return this.skills.create(profile.id, input);
  }

  @Mutation(() => Skill)
  updateSkill(
      @Args('id', { type: () => ID }) id: string,
      @Args('updateSkillInput') input: UpdateSkillInput,
  ) {
    return this.skills.update(id, input);
  }

  @Mutation(() => Skill)
  deleteSkill(@Args('id', { type: () => ID }) id: string) {
    return this.skills.remove(id);
  }
}
