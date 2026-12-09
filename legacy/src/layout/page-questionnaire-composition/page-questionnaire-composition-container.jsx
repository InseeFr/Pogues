import { connect } from 'react-redux';

import PageQuestionnaireComposition from './page-questionnaire-composition';

const mapStateToProps = (
  _state,
  {
    match: {
      params: { id },
    },
  },
) => ({
  id,
});

const PageQuestionnaireCompositionContainer = connect(mapStateToProps)(
  PageQuestionnaireComposition,
);

export default PageQuestionnaireCompositionContainer;
