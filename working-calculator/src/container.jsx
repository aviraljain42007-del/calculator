import css from './container.module.css'
function Container ({children}){
    return <div className ={`${css.divi}`} >{children}</div>
}
export default Container;