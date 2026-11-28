import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CreateExperienceInput {
    @Field() company!: string;
    @Field() position!: string;
    @Field({ nullable: true }) location?: string;
    @Field(() => Date) startDate!: Date;
    @Field(() => Date, { nullable: true }) endDate?: Date;
    @Field({ nullable: true, defaultValue: false }) isCurrent?: boolean;
    @Field({ nullable: true }) description?: string;
    @Field(() => [String], { nullable: true }) achievements?: string[];
}

@InputType()
export class UpdateExperienceInput {
    @Field({ nullable: true }) company?: string;
    @Field({ nullable: true }) position?: string;
    @Field({ nullable: true }) location?: string;
    @Field(() => Date, { nullable: true }) startDate?: Date;
    @Field(() => Date, { nullable: true }) endDate?: Date;
    @Field({ nullable: true }) isCurrent?: boolean;
    @Field({ nullable: true }) description?: string;
    @Field(() => [String], { nullable: true }) achievements?: string[];
}