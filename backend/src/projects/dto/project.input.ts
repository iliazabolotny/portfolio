import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateProjectInput {
    @Field() name!: string;
    @Field({ nullable: true }) description?: string;
    @Field({ nullable: true }) url?: string;
    @Field({ nullable: true }) repositoryUrl?: string;
    @Field(() => [String], { nullable: true }) technologies?: string[];
    @Field(() => [String], { nullable: true }) authors?: string[];
    @Field({ nullable: true, defaultValue: false }) featured?: boolean;
    @Field({ nullable: true }) status?: string;
    @Field(() => Date, { nullable: true }) releaseDate?: Date;
}

@InputType()
export class UpdateProjectInput {
    @Field({ nullable: true }) name?: string;
    @Field({ nullable: true }) description?: string;
    @Field({ nullable: true }) url?: string;
    @Field({ nullable: true }) repositoryUrl?: string;
    @Field(() => [String], { nullable: true }) technologies?: string[];
    @Field(() => [String], { nullable: true }) authors?: string[];
    @Field({ nullable: true }) featured?: boolean;
    @Field({ nullable: true }) status?: string;
    @Field(() => Date, { nullable: true }) releaseDate?: Date;
}