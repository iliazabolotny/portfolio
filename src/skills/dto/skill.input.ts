import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateSkillInput {
    @Field() name!: string;
    @Field({ nullable: true }) category?: string;
    @Field({ nullable: true }) level?: string;
}

@InputType()
export class UpdateSkillInput {
    @Field({ nullable: true }) name?: string;
    @Field({ nullable: true }) category?: string;
    @Field({ nullable: true }) level?: string;
}