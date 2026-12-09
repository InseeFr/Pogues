import { useContext, useEffect, useRef } from 'react';

import { useDispatch, useSelector, useStore } from 'react-redux';

import {
  setActiveCodeLists,
  setActiveComponents,
  setActiveQuestionnaire,
  setActiveVariables,
} from '../actions/app-state';
import {
  loadQuestionnaire,
  loadQuestionnaireWithVersion,
} from '../actions/questionnaire';
import { AuthContext } from '../auth/context';
import { getCollectedVariablesByQuestion } from '../utils/variables/collected-variables-utils';

/**
 * Make sure the questionnaire is loaded in the store and set as the active one
 * (with its components, codes lists and variables).
 *
 * Every page working on a questionnaire must call it: when the legacy app is
 * mounted by the next app, the redux store is created anew on each route, so a
 * page cannot rely on another one having loaded the questionnaire beforehand.
 */
export function useLoadActiveQuestionnaire(id, versionId) {
  const dispatch = useDispatch();
  const store = useStore();
  const { getAccessToken } = useContext(AuthContext);

  const questionnaire = useSelector((state) => state.questionnaireById[id]);
  const activeQuestionnaireId = useSelector(
    (state) => state.appState.activeQuestionnaire?.id,
  );

  // Set when this hook triggers a load, so that the loaded questionnaire
  // replaces the active one even if it has the same id.
  const toInitialize = useRef(false);

  useEffect(() => {
    if (questionnaire) return;

    let cancelled = false;
    getAccessToken().then((accessToken) => {
      if (cancelled) return;
      toInitialize.current = true;
      if (versionId) {
        dispatch(loadQuestionnaireWithVersion(id, versionId, accessToken));
      } else {
        dispatch(loadQuestionnaire(id, accessToken));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id, versionId, questionnaire, dispatch, getAccessToken]);

  useEffect(() => {
    if (!questionnaire) return;
    if (!toInitialize.current && activeQuestionnaireId === id) return;

    toInitialize.current = false;
    const state = store.getState();
    dispatch(setActiveQuestionnaire(questionnaire));
    dispatch(setActiveComponents(state.componentByQuestionnaire[id] ?? {}));
    dispatch(setActiveCodeLists(state.codeListByQuestionnaire[id] ?? {}));
    dispatch(
      setActiveVariables({
        activeCalculatedVariablesById:
          state.calculatedVariableByQuestionnaire[id] ?? {},
        activeExternalVariablesById:
          state.externalVariableByQuestionnaire[id] ?? {},
        collectedVariableByQuestion: getCollectedVariablesByQuestion(
          state.componentByQuestionnaire[id],
          state.collectedVariableByQuestionnaire[id],
        ),
      }),
    );
  }, [id, questionnaire, activeQuestionnaireId, dispatch, store]);

  return questionnaire;
}
