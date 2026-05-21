import { CreateStudyGroupData, CreateStudyGroupVariables, GetMyStudyGroupsData, JoinStudyGroupData, JoinStudyGroupVariables, GetStudyGroupPostsData, GetStudyGroupPostsVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateStudyGroup(options?: useDataConnectMutationOptions<CreateStudyGroupData, FirebaseError, CreateStudyGroupVariables>): UseDataConnectMutationResult<CreateStudyGroupData, CreateStudyGroupVariables>;
export function useCreateStudyGroup(dc: DataConnect, options?: useDataConnectMutationOptions<CreateStudyGroupData, FirebaseError, CreateStudyGroupVariables>): UseDataConnectMutationResult<CreateStudyGroupData, CreateStudyGroupVariables>;

export function useGetMyStudyGroups(options?: useDataConnectQueryOptions<GetMyStudyGroupsData>): UseDataConnectQueryResult<GetMyStudyGroupsData, undefined>;
export function useGetMyStudyGroups(dc: DataConnect, options?: useDataConnectQueryOptions<GetMyStudyGroupsData>): UseDataConnectQueryResult<GetMyStudyGroupsData, undefined>;

export function useJoinStudyGroup(options?: useDataConnectMutationOptions<JoinStudyGroupData, FirebaseError, JoinStudyGroupVariables>): UseDataConnectMutationResult<JoinStudyGroupData, JoinStudyGroupVariables>;
export function useJoinStudyGroup(dc: DataConnect, options?: useDataConnectMutationOptions<JoinStudyGroupData, FirebaseError, JoinStudyGroupVariables>): UseDataConnectMutationResult<JoinStudyGroupData, JoinStudyGroupVariables>;

export function useGetStudyGroupPosts(vars: GetStudyGroupPostsVariables, options?: useDataConnectQueryOptions<GetStudyGroupPostsData>): UseDataConnectQueryResult<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
export function useGetStudyGroupPosts(dc: DataConnect, vars: GetStudyGroupPostsVariables, options?: useDataConnectQueryOptions<GetStudyGroupPostsData>): UseDataConnectQueryResult<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
