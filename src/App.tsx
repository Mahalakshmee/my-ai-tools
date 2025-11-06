import Toolcard from "./Toolcard";

function App() {
  const tools = [
    {index:"1",name:"ChatGpt",description:"AI chatbot developed by OpenAI. Helps developers generate code, explanations, and text content quickly.",link:"https://chat.openai.com"},
    {index:"2",name:"Gemini",description:"Google's AI model for understanding text, code, and data. Useful for coding and reasoning tasks.",link:"https://gemini.google.com/"},
    {index:"3",name:"Poe",description:"Platform that allows users to interact with multiple AI chatbots in one place. Supports creative and coding tasks",link:"https://poe.com/"},
    {index:"4",name:"Claude",description:"AI assistant by Anthropic. Helps with writing, summarization, and reasoning tasks for developers and businesses.",link: "https://claude.ai/"},
    {index:"5",name:"Perplexity",description:"AI-powered search assistant that provides direct answers and summaries from the web efficiently.",link:"https://www.perplexity.ai/"},
  ];

  return (
    <div className="p-8"> 
      <h1 className="main-title">Top 5 AI Tools</h1>
      <div className="solid">
        {tools.map((tool,index)=>(
          <Toolcard
            key={index}
            index={tool.index}
            name={tool.name}
            description={tool.description}
            link={tool.link}
          />
        ))}
      </div>
    </div>
  );
}

export default App
