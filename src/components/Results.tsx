import useQuiz from '../contexts/useQuiz';
import { getRecommendation } from '../quiz';

const Results = () => {
  const { scores } = useQuiz();
  const category = getRecommendation(scores);
  let resultMessage, resultHeading, resultLink;

  switch (category) {
    case 'budget':
      resultHeading = 'Budget Package';
      resultMessage = 'Our high volume package is a collection of carefully curated products specifically selected for a shop looking to serve lots of coffee to lots of customers with very little friction points. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae auctor eu augue ut lectus arcu bibendum.';
      resultLink = <a href="/budget">Shop {resultHeading} &gt;</a>;
      break;
    case 'highVolume':
      resultHeading = 'High Volume Package';
      resultMessage = 'Our high volume package is a collection of carefully curated products specifically selected for a shop looking to serve lots of coffee to lots of customers with very little friction points. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae auctor eu augue ut lectus arcu bibendum.';
      resultLink = <a href="/high-volume">Shop {resultHeading} &gt;</a>;
      break;
    case 'specialty':
      resultHeading = 'Specialty Package';
      resultMessage = 'You don’t compromise on quality and process. Creating the best coffee requires equipment as comprehensive as your process and knowledge and we’ve curated a collection just for you. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae auctor eu augue ut lectus arcu bibendum.';
      resultLink = <a href="/specialty">Shop {resultHeading} &gt;</a>;
      break;
  }

  return (
    <div>
      <p>Thanks for taking the time to answer our questions</p>
      <h4>Based on your answers, we recommend our:</h4>
      <h2 tabIndex={-1} data-quiz-focus>{resultHeading}</h2>
      <p>{resultMessage}</p>
      <p>{resultLink}</p>
    </div>
  );
};

export default Results;
