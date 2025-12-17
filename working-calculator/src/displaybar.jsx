import css from './displaybar.module.css'
function Display({sees}){
return (
 <center>  <input type = "text" className ={`${css.text}`} value = {sees} readOnly ></input></center> 
)
}
export default Display;