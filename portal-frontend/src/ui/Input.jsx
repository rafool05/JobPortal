export function Input(props){
    return <div className="select-none">
        <input 
            name = {props.name}
            className="w-full ring-1 text-purple-dark ring-purple-medium p-1 placeholder-purple-light shadow-sm rounded-md focus:outline-none focus:ring-2"
            placeholder={props.placeholder}
            type={props.type}
            onChange={props.onChange} 
            value={props.value}
            required
        />
    </div>
}