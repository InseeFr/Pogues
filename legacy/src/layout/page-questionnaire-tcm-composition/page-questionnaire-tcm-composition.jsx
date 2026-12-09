import { useCallback, useEffect } from 'react';

import { useDispatch } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';

import { setSelectedComponentId } from '../../actions/app-state';
import { useLoadActiveQuestionnaire } from '../../hooks/use-load-active-questionnaire';
import { QuestionnaireList } from '../questionnaire-list';
import { QuestionnaireNav } from '../questionnaire-nav';

// Prop types and default props

const PageQuestionnaireTcmComposition = ({ id }) => {
  const history = useHistory();
  const dispatch = useDispatch();
  useLoadActiveQuestionnaire(id);

  // Retrieve `selectedComponentId` from url for adding it to state.
  // We don't simply give it as param to `QuestionnaireList` cause it's also used in main questionnaire page,
  // and it would cause too many issues.
  const { search } = useLocation();
  const selectedComponentId = new URLSearchParams(search).get(
    'selectedComponentId',
  );
  useEffect(() => {
    dispatch(setSelectedComponentId(selectedComponentId ?? ''));
  }, [dispatch, selectedComponentId]);

  const routeBackToQuestionnaire = useCallback(() => {
    const path = `/questionnaire/${id}`;
    history.push(path);
  }, [history, id]);

  return (
    <div id="questionnaire-composition">
      <QuestionnaireNav />
      <div id="composition">
        <QuestionnaireList
          isComposition
          isTcm
          handleCloseNewQuestionnaire={routeBackToQuestionnaire}
        />
      </div>
    </div>
  );
};

export default PageQuestionnaireTcmComposition;
