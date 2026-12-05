import { useContext } from 'react';

import { useRouteMatch } from 'react-router-dom';

import { QuestionnaireReadonlyContext } from './QuestionnaireReadonlyContext';

/**
 * Whether or not the app is currently readonly.
 *
 * It should be readonly when browsing an older version
 * or when the user does not have write permission.
 */
export const useQuestionnaireReadonly = () => {
  const isPermissionReadonly = useContext(QuestionnaireReadonlyContext);
  const { path } = useRouteMatch();
  const isVersionPage = path.startsWith(
    '/questionnaire/:id/version/:versionId',
  );

  return isPermissionReadonly || isVersionPage;
};
