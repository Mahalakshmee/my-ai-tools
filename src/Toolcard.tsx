type Toolprops={
    index:string,
    name:string,
    description:string,
    link:string,
};

function Toolcard(props:Toolprops){
    
    return(
        
        <div className="tool-card">
    
      <h2>{props.index}. {props.name}</h2>
      <p>{props.description}</p>
      <a href={props.link} target="_blank" rel="noopener noreferrer">
        🔗 Visit Website
      </a>
    
      </div>
    );
}

export default Toolcard;
