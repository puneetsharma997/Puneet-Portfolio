import "./customChips.scss";

const CustomChips = ({ data = "", className = "" }) => {
  return (
    <div className={`custom-chips ${className}`}>{data}</div>
  )
}

export default CustomChips
