import "./spinner.scss";

const Spinner = ({ className = "" }) => {
  return (
    <div className={`spinner ${className}`}></div>
  )
}

export default Spinner;
