import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Comment_Key {
  id: UUIDString;
  __typename?: 'Comment_Key';
}

export interface CreateStudyGroupData {
  studyGroup_insert: StudyGroup_Key;
}

export interface CreateStudyGroupVariables {
  name: string;
  description: string;
  academicYear?: string | null;
  courseCode?: string | null;
}

export interface GetMyStudyGroupsData {
  studyGroups: ({
    id: UUIDString;
    name: string;
    description: string;
    createdAt: TimestampString;
    courseCode?: string | null;
    academicYear?: string | null;
  } & StudyGroup_Key)[];
}

export interface GetStudyGroupPostsData {
  posts: ({
    id: UUIDString;
    title: string;
    content: string;
    createdAt: TimestampString;
    author?: {
      displayName: string;
    };
  } & Post_Key)[];
}

export interface GetStudyGroupPostsVariables {
  studyGroupId: UUIDString;
}

export interface JoinStudyGroupData {
  membership_insert: Membership_Key;
}

export interface JoinStudyGroupVariables {
  studyGroupId: UUIDString;
}

export interface Membership_Key {
  userId: UUIDString;
  studyGroupId: UUIDString;
  __typename?: 'Membership_Key';
}

export interface Post_Key {
  id: UUIDString;
  __typename?: 'Post_Key';
}

export interface StudyGroup_Key {
  id: UUIDString;
  __typename?: 'StudyGroup_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateStudyGroupRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudyGroupVariables): MutationRef<CreateStudyGroupData, CreateStudyGroupVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateStudyGroupVariables): MutationRef<CreateStudyGroupData, CreateStudyGroupVariables>;
  operationName: string;
}
export const createStudyGroupRef: CreateStudyGroupRef;

export function createStudyGroup(vars: CreateStudyGroupVariables): MutationPromise<CreateStudyGroupData, CreateStudyGroupVariables>;
export function createStudyGroup(dc: DataConnect, vars: CreateStudyGroupVariables): MutationPromise<CreateStudyGroupData, CreateStudyGroupVariables>;

interface GetMyStudyGroupsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyStudyGroupsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyStudyGroupsData, undefined>;
  operationName: string;
}
export const getMyStudyGroupsRef: GetMyStudyGroupsRef;

export function getMyStudyGroups(options?: ExecuteQueryOptions): QueryPromise<GetMyStudyGroupsData, undefined>;
export function getMyStudyGroups(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMyStudyGroupsData, undefined>;

interface JoinStudyGroupRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: JoinStudyGroupVariables): MutationRef<JoinStudyGroupData, JoinStudyGroupVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: JoinStudyGroupVariables): MutationRef<JoinStudyGroupData, JoinStudyGroupVariables>;
  operationName: string;
}
export const joinStudyGroupRef: JoinStudyGroupRef;

export function joinStudyGroup(vars: JoinStudyGroupVariables): MutationPromise<JoinStudyGroupData, JoinStudyGroupVariables>;
export function joinStudyGroup(dc: DataConnect, vars: JoinStudyGroupVariables): MutationPromise<JoinStudyGroupData, JoinStudyGroupVariables>;

interface GetStudyGroupPostsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudyGroupPostsVariables): QueryRef<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStudyGroupPostsVariables): QueryRef<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
  operationName: string;
}
export const getStudyGroupPostsRef: GetStudyGroupPostsRef;

export function getStudyGroupPosts(vars: GetStudyGroupPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
export function getStudyGroupPosts(dc: DataConnect, vars: GetStudyGroupPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;

