# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetMyStudyGroups*](#getmystudygroups)
  - [*GetStudyGroupPosts*](#getstudygroupposts)
- [**Mutations**](#mutations)
  - [*CreateStudyGroup*](#createstudygroup)
  - [*JoinStudyGroup*](#joinstudygroup)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetMyStudyGroups
You can execute the `GetMyStudyGroups` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMyStudyGroups(options?: ExecuteQueryOptions): QueryPromise<GetMyStudyGroupsData, undefined>;

interface GetMyStudyGroupsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyStudyGroupsData, undefined>;
}
export const getMyStudyGroupsRef: GetMyStudyGroupsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyStudyGroups(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMyStudyGroupsData, undefined>;

interface GetMyStudyGroupsRef {
  ...
  (dc: DataConnect): QueryRef<GetMyStudyGroupsData, undefined>;
}
export const getMyStudyGroupsRef: GetMyStudyGroupsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyStudyGroupsRef:
```typescript
const name = getMyStudyGroupsRef.operationName;
console.log(name);
```

### Variables
The `GetMyStudyGroups` query has no variables.
### Return Type
Recall that executing the `GetMyStudyGroups` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyStudyGroupsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetMyStudyGroups`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyStudyGroups } from '@dataconnect/generated';


// Call the `getMyStudyGroups()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyStudyGroups();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyStudyGroups(dataConnect);

console.log(data.studyGroups);

// Or, you can use the `Promise` API.
getMyStudyGroups().then((response) => {
  const data = response.data;
  console.log(data.studyGroups);
});
```

### Using `GetMyStudyGroups`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyStudyGroupsRef } from '@dataconnect/generated';


// Call the `getMyStudyGroupsRef()` function to get a reference to the query.
const ref = getMyStudyGroupsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyStudyGroupsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.studyGroups);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.studyGroups);
});
```

## GetStudyGroupPosts
You can execute the `GetStudyGroupPosts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStudyGroupPosts(vars: GetStudyGroupPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;

interface GetStudyGroupPostsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudyGroupPostsVariables): QueryRef<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
}
export const getStudyGroupPostsRef: GetStudyGroupPostsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudyGroupPosts(dc: DataConnect, vars: GetStudyGroupPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;

interface GetStudyGroupPostsRef {
  ...
  (dc: DataConnect, vars: GetStudyGroupPostsVariables): QueryRef<GetStudyGroupPostsData, GetStudyGroupPostsVariables>;
}
export const getStudyGroupPostsRef: GetStudyGroupPostsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudyGroupPostsRef:
```typescript
const name = getStudyGroupPostsRef.operationName;
console.log(name);
```

### Variables
The `GetStudyGroupPosts` query requires an argument of type `GetStudyGroupPostsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStudyGroupPostsVariables {
  studyGroupId: UUIDString;
}
```
### Return Type
Recall that executing the `GetStudyGroupPosts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudyGroupPostsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetStudyGroupPosts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudyGroupPosts, GetStudyGroupPostsVariables } from '@dataconnect/generated';

// The `GetStudyGroupPosts` query requires an argument of type `GetStudyGroupPostsVariables`:
const getStudyGroupPostsVars: GetStudyGroupPostsVariables = {
  studyGroupId: ..., 
};

// Call the `getStudyGroupPosts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudyGroupPosts(getStudyGroupPostsVars);
// Variables can be defined inline as well.
const { data } = await getStudyGroupPosts({ studyGroupId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudyGroupPosts(dataConnect, getStudyGroupPostsVars);

console.log(data.posts);

// Or, you can use the `Promise` API.
getStudyGroupPosts(getStudyGroupPostsVars).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

### Using `GetStudyGroupPosts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudyGroupPostsRef, GetStudyGroupPostsVariables } from '@dataconnect/generated';

// The `GetStudyGroupPosts` query requires an argument of type `GetStudyGroupPostsVariables`:
const getStudyGroupPostsVars: GetStudyGroupPostsVariables = {
  studyGroupId: ..., 
};

// Call the `getStudyGroupPostsRef()` function to get a reference to the query.
const ref = getStudyGroupPostsRef(getStudyGroupPostsVars);
// Variables can be defined inline as well.
const ref = getStudyGroupPostsRef({ studyGroupId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudyGroupPostsRef(dataConnect, getStudyGroupPostsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.posts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateStudyGroup
You can execute the `CreateStudyGroup` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createStudyGroup(vars: CreateStudyGroupVariables): MutationPromise<CreateStudyGroupData, CreateStudyGroupVariables>;

interface CreateStudyGroupRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudyGroupVariables): MutationRef<CreateStudyGroupData, CreateStudyGroupVariables>;
}
export const createStudyGroupRef: CreateStudyGroupRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createStudyGroup(dc: DataConnect, vars: CreateStudyGroupVariables): MutationPromise<CreateStudyGroupData, CreateStudyGroupVariables>;

interface CreateStudyGroupRef {
  ...
  (dc: DataConnect, vars: CreateStudyGroupVariables): MutationRef<CreateStudyGroupData, CreateStudyGroupVariables>;
}
export const createStudyGroupRef: CreateStudyGroupRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createStudyGroupRef:
```typescript
const name = createStudyGroupRef.operationName;
console.log(name);
```

### Variables
The `CreateStudyGroup` mutation requires an argument of type `CreateStudyGroupVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateStudyGroupVariables {
  name: string;
  description: string;
  academicYear?: string | null;
  courseCode?: string | null;
}
```
### Return Type
Recall that executing the `CreateStudyGroup` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateStudyGroupData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateStudyGroupData {
  studyGroup_insert: StudyGroup_Key;
}
```
### Using `CreateStudyGroup`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createStudyGroup, CreateStudyGroupVariables } from '@dataconnect/generated';

// The `CreateStudyGroup` mutation requires an argument of type `CreateStudyGroupVariables`:
const createStudyGroupVars: CreateStudyGroupVariables = {
  name: ..., 
  description: ..., 
  academicYear: ..., // optional
  courseCode: ..., // optional
};

// Call the `createStudyGroup()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createStudyGroup(createStudyGroupVars);
// Variables can be defined inline as well.
const { data } = await createStudyGroup({ name: ..., description: ..., academicYear: ..., courseCode: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createStudyGroup(dataConnect, createStudyGroupVars);

console.log(data.studyGroup_insert);

// Or, you can use the `Promise` API.
createStudyGroup(createStudyGroupVars).then((response) => {
  const data = response.data;
  console.log(data.studyGroup_insert);
});
```

### Using `CreateStudyGroup`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createStudyGroupRef, CreateStudyGroupVariables } from '@dataconnect/generated';

// The `CreateStudyGroup` mutation requires an argument of type `CreateStudyGroupVariables`:
const createStudyGroupVars: CreateStudyGroupVariables = {
  name: ..., 
  description: ..., 
  academicYear: ..., // optional
  courseCode: ..., // optional
};

// Call the `createStudyGroupRef()` function to get a reference to the mutation.
const ref = createStudyGroupRef(createStudyGroupVars);
// Variables can be defined inline as well.
const ref = createStudyGroupRef({ name: ..., description: ..., academicYear: ..., courseCode: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createStudyGroupRef(dataConnect, createStudyGroupVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.studyGroup_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.studyGroup_insert);
});
```

## JoinStudyGroup
You can execute the `JoinStudyGroup` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
joinStudyGroup(vars: JoinStudyGroupVariables): MutationPromise<JoinStudyGroupData, JoinStudyGroupVariables>;

interface JoinStudyGroupRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: JoinStudyGroupVariables): MutationRef<JoinStudyGroupData, JoinStudyGroupVariables>;
}
export const joinStudyGroupRef: JoinStudyGroupRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
joinStudyGroup(dc: DataConnect, vars: JoinStudyGroupVariables): MutationPromise<JoinStudyGroupData, JoinStudyGroupVariables>;

interface JoinStudyGroupRef {
  ...
  (dc: DataConnect, vars: JoinStudyGroupVariables): MutationRef<JoinStudyGroupData, JoinStudyGroupVariables>;
}
export const joinStudyGroupRef: JoinStudyGroupRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the joinStudyGroupRef:
```typescript
const name = joinStudyGroupRef.operationName;
console.log(name);
```

### Variables
The `JoinStudyGroup` mutation requires an argument of type `JoinStudyGroupVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface JoinStudyGroupVariables {
  studyGroupId: UUIDString;
}
```
### Return Type
Recall that executing the `JoinStudyGroup` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `JoinStudyGroupData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface JoinStudyGroupData {
  membership_insert: Membership_Key;
}
```
### Using `JoinStudyGroup`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, joinStudyGroup, JoinStudyGroupVariables } from '@dataconnect/generated';

// The `JoinStudyGroup` mutation requires an argument of type `JoinStudyGroupVariables`:
const joinStudyGroupVars: JoinStudyGroupVariables = {
  studyGroupId: ..., 
};

// Call the `joinStudyGroup()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await joinStudyGroup(joinStudyGroupVars);
// Variables can be defined inline as well.
const { data } = await joinStudyGroup({ studyGroupId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await joinStudyGroup(dataConnect, joinStudyGroupVars);

console.log(data.membership_insert);

// Or, you can use the `Promise` API.
joinStudyGroup(joinStudyGroupVars).then((response) => {
  const data = response.data;
  console.log(data.membership_insert);
});
```

### Using `JoinStudyGroup`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, joinStudyGroupRef, JoinStudyGroupVariables } from '@dataconnect/generated';

// The `JoinStudyGroup` mutation requires an argument of type `JoinStudyGroupVariables`:
const joinStudyGroupVars: JoinStudyGroupVariables = {
  studyGroupId: ..., 
};

// Call the `joinStudyGroupRef()` function to get a reference to the mutation.
const ref = joinStudyGroupRef(joinStudyGroupVars);
// Variables can be defined inline as well.
const ref = joinStudyGroupRef({ studyGroupId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = joinStudyGroupRef(dataConnect, joinStudyGroupVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.membership_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.membership_insert);
});
```

