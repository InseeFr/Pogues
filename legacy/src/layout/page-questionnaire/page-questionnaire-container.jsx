import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import { loadExternalQuestionnairesIfNeeded } from '../../actions/metadata';
import PageQuestionnaire from './page-questionnaire';

// Prop types and default props

const propTypes = {
  match: PropTypes.shape({
    params: PropTypes.shape({
      id: PropTypes.string.isRequired,
    }).isRequired,
  }),
  history: PropTypes.object.isRequired,
};

// Container

const mapStateToProps = (
  state,
  {
    match: {
      params: { id, versionId },
    },
  },
) => {
  return {
    id,
    versionId,
    appState: state.appState,
    loading: state.questionnaireById.loader,
    loadingError: state.questionnaireById.loadingError,
  };
};

const mapDispatchToProps = {
  loadExternalQuestionnairesIfNeeded,
};

const PageQuestionnaireContainer = connect(
  mapStateToProps,
  mapDispatchToProps,
)(PageQuestionnaire);

PageQuestionnaireContainer.propTypes = propTypes;

export default PageQuestionnaireContainer;
