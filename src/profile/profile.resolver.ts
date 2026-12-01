import {Resolver, Query, Mutation, Args, ID} from '@nestjs/graphql';
import { ProfileService } from './profile.service';
import { Profile } from './models/profile.model';
import { ExperienceService } from '../experience/experience.service';
import {Experience} from "../experience/models/experience.model";
import {CreateExperienceInput, UpdateExperienceInput} from "../experience/dto/experience.input";
import {Project} from "../projects/models/project.model";
import {CreateProjectInput, UpdateProjectInput} from "../projects/dto/project.input";
import {ProjectsService} from "../projects/projects.service";

@Resolver(() => Profile)
export class ProfileResolver {
  constructor(
    private readonly profiles: ProfileService,
    private readonly experience: ExperienceService,
    private readonly projects: ProjectsService
  ) {}

  @Query(() => Profile, { name: 'profile'})
  profile() {
     return this.profiles.getProfile(); 
  }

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
      @Args('input') input: UpdateProjectInput,
  ) {
    return this.projects.update(id, input);
  }

  @Mutation(() => Project)
  deleteProject(@Args('id', { type: () => ID }) id: string) {
    return this.projects.remove(id);
  }
}
