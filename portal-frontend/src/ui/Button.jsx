import clsx from 'clsx'
export function Button(props){
    return <button 
    type={props.type}
    className="select-none px-4 py-2 rounded-md transition text-purple-darker bg-purple-light hover:bg-purple-darker hover:text-white focus:bg-purple-darker focus:text-white"
    onClick = {props.onClick}
    > 
    {props.text}
    </button>
}