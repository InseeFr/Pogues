import { useContext, useEffect } from 'react';

import PropTypes from 'prop-types';

import { AuthContext } from '@/auth/context';

import { useLoadActiveQuestionnaire } from '../../hooks/use-load-active-questionnaire';
import { GenericInput } from '../generic-input';
import Loader from '../loader';
import { QuestionnaireListComponents } from '../questionnaire-list-components';
import { QuestionnaireNav } from '../questionnaire-nav';

// Prop types and default props

export const propTypes = {
  id: PropTypes.string.isRequired,
  versionId: PropTypes.string,
  history: PropTypes.object.isRequired,
};

export const defaultProps = {
  versionId: '',
};

const PageQuestionnaire = (props) => {
  const {
    id,
    versionId,
    loading,
    loadingError,
    loadExternalQuestionnairesIfNeeded,
    history,
    appState,
  } = props;

  const { getAccessToken } = useContext(AuthContext);

  useLoadActiveQuestionnaire(id, versionId);

  useEffect(() => {
    const loadExternalQuestionnairesIfNeededWithToken = async (ref) => {
      const accessToken = await getAccessToken();
      loadExternalQuestionnairesIfNeeded(ref, accessToken);
    };
    if (
      appState.activeQuestionnaire.childQuestionnaireRef &&
      appState.activeQuestionnaire.childQuestionnaireRef.length !== 0
    ) {
      appState.activeQuestionnaire.childQuestionnaireRef.map((ref) =>
        loadExternalQuestionnairesIfNeededWithToken(ref),
      );
    }
  }, [
    appState.activeQuestionnaire.childQuestionnaireRef,
    loadExternalQuestionnairesIfNeeded,
    getAccessToken,
  ]);

  if (loadingError) {
    // throw error, it will be handled by next app
    throw loadingError;
  }

  return (
    <div id="page-questionnaire">
      {loadingError ? (
        <div>
          <QuestionnaireNav />
        </div>
      ) : loading ? (
        <Loader />
      ) : (
        <div>
          <GenericInput />
          <div className="questionnaire-content">
            <QuestionnaireNav />
            <QuestionnaireListComponents navigate={history.push} />
          </div>
        </div>
      )}
    </div>
  );
};

export default PageQuestionnaire;
