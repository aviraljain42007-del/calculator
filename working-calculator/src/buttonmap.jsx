import Buttonsingle from "./buttonsingle";
import css from './buttonmap.module.css'
function Buttonmap({ nums , sees}) {
  return (
    <div className= {`${css.container}`}>
      {nums.map((num) => (
        <Buttonsingle num={num} sees = {sees}> </Buttonsingle>
      ))}
    </div>
  );
}
export default Buttonmap;
