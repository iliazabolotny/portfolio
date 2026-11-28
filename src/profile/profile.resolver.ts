import {Resolver, Query, Mutation, Args, ID} from '@nestjs/graphql';
import { ProfileService } from './profile.service';
import { Profile } from './models/profile.model';
import { ExperienceService } from '../experience/experience.service';
import {Experience} from "../experience/models/experience.model";
import {CreateExperienceInput, UpdateExperienceInput} from "../experience/dto/experience.input";

@Resolver(() => Profile)
export class ProfileResolver {
  constructor(
    private readonly profiles: ProfileService,
    private readonly experience: ExperienceService,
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
}
