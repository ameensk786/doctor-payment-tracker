
import "./DemoNotice.css";

const DemoNotice = () => {
  return (
    <div className="demo-notice">
      <span>
        Demonstration environment: all people, patients,
        amounts and MBS rule parameters are synthetic.
        Internal billing sign-off is not Medicare certification.
      </span>
    </div>
  );
};

export default DemoNotice;
