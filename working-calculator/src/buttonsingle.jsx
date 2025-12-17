import css from './buttonsingle.module.css'
function Buttonsingle({num , sees}){
return (
    <button className = {`${css.button}`} onClick={() => sees(num)}>{num}</button>
)
}
export default Buttonsingle;