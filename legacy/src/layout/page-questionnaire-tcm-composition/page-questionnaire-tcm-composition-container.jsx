import { connect } from 'react-redux';

import PageQuestionnaireTcmComposition from './page-questionnaire-tcm-composition';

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

const PageQuestionnaireTcmCompositionContainer = connect(mapStateToProps)(
  PageQuestionnaireTcmComposition,
);

export default PageQuestionnaireTcmCompositionContainer;
