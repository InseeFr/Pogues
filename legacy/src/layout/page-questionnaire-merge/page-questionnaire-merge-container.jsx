import { connect } from 'react-redux';

import PageQuestionnaireMerge from './page-questionnaire-merge';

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

const PageQuestionnaireMergeContainer = connect(mapStateToProps)(
  PageQuestionnaireMerge,
);

export default PageQuestionnaireMergeContainer;
