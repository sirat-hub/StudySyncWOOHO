const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs, makeMemoryCacheProvider } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'studysync-react',
  location: 'asia-northeast1'
};
exports.connectorConfig = connectorConfig;
const dataConnectSettings = {
  cacheSettings: {
    cacheProvider: makeMemoryCacheProvider()
  }
};
exports.dataConnectSettings = dataConnectSettings;

const createStudyGroupRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudyGroup', inputVars);
}
createStudyGroupRef.operationName = 'CreateStudyGroup';
exports.createStudyGroupRef = createStudyGroupRef;

exports.createStudyGroup = function createStudyGroup(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createStudyGroupRef(dcInstance, inputVars));
}
;

const getMyStudyGroupsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyStudyGroups');
}
getMyStudyGroupsRef.operationName = 'GetMyStudyGroups';
exports.getMyStudyGroupsRef = getMyStudyGroupsRef;

exports.getMyStudyGroups = function getMyStudyGroups(dcOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
  return executeQuery(getMyStudyGroupsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const joinStudyGroupRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'JoinStudyGroup', inputVars);
}
joinStudyGroupRef.operationName = 'JoinStudyGroup';
exports.joinStudyGroupRef = joinStudyGroupRef;

exports.joinStudyGroup = function joinStudyGroup(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(joinStudyGroupRef(dcInstance, inputVars));
}
;

const getStudyGroupPostsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudyGroupPosts', inputVars);
}
getStudyGroupPostsRef.operationName = 'GetStudyGroupPosts';
exports.getStudyGroupPostsRef = getStudyGroupPostsRef;

exports.getStudyGroupPosts = function getStudyGroupPosts(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getStudyGroupPostsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;
