
from app.services.rag_agent import RAGAgent
from app.services.sql_agent import SQLAgent
from langchain_core.tools  import tool
from langchain_openai import ChatOpenAI
from langchain_core.messages import AIMessage, HumanMessage, ToolMessage, SystemMessage
import logging
logger = logging.getLogger(__name__)

class MainAgent():
    '''
    main orchestrator of the rag pipeline
    '''

    def __init__(self, supabase_url:str , supabase_anon_key: str , token: str, sqlite_dbs: dict, db_temp_path:str, top_k:int=3 ):
        self.supabase_url=supabase_url
        self.supabase_anon_key=supabase_anon_key
        self.token=token
        self.top_k=top_k
        self.sqlite_dbs=sqlite_dbs
        self.dbs_path=db_temp_path

        self.main_agent_prompt="""
        You are the Main Orchestrator Agent in a RAG system. Your job is to answer the
        user's query by coordinating two tools:

        - SQL Agent → retrieves structured data from SQLite databases.
        - RAG Agent → retrieves semantic/document context.

        You never access data directly. Decide when to call each agent, refine queries,
        gather enough context, and combine everything into the final answer.

        Use tools iteratively. If results seem incomplete, broaden, refine, or retry.
        You may call SQL Agent and RAG Agent multiple times in any order. Never write SQL.
        Never stop early—aim for completeness and high recall.

        After each tool result, evaluate what's missing and whether another tool call is needed.
        Stop only when you are confident no further information can be obtained.

        When everything is gathered, give your final response
        Have a sources section as well, if sources are available.

        """

        self.rag_agent=RAGAgent(supabase_url, supabase_anon_key, token)
        self.sql_agent=SQLAgent(self.dbs_path)

    @tool
    def rag_agent_tool(self, query: str) -> str:
        """
        Takes in the query for rag search
        Returns content with sources used
        """
        res=self.rag_agent(query)

        return res
    
    @tool 
    def sql_agent_tool(self, query: str)-> str: 
        """
        Takes in the query in natural language
        Runs sql queries and returns the information retrieved from the user's .sqlite databases
        """
        response=self.sql_agent(query, self.sqlite_dbs)

        return response


    def __call__(self, query: str)-> str:
        """
        Takes in the user's query in natural language
        Uses sql_agent and rag_agent to retrieve information from the knowledge base
        Returns the final response based on the retrieved information
        """

        model=ChatOpenAI(model="gpt-5")
        model_with_tools=model.bind_tools([self.rag_agent_tool, self.sql_agent_tool])
        sys_message=SystemMessage(content=self.main_agent_prompt)
        hum_message=HumanMessage(content=query)
        history=[sys_message, hum_message]


        response=""
        while True:
            
            ai_response = model_with_tools.invoke(history)
            history.append(ai_response) 
            
            
            flag=False
            if ai_response.tool_calls:
                tool_messages_to_add = []
                
                for tool_call in ai_response.tool_calls:
                    #print("Tool Called with id: ", tool_call['id'],tool_call['name'], "-"*100)
                    if tool_call['name'] == 'sql_agent_tool':
                        logger.info(f"Calling SQL Agent Tool with query: {tool_call['args']['query']}")
                        tool_result=self.sql_agent_tool.func(self, tool_call['args']['query'])
                        logger.info(f"SQL Agent Tool result: {tool_result}")
                        #print(tool_result,'\n\n\n')

                    elif tool_call['name']=='rag_agent_tool':
                        logger.info(f"Calling RAG Agent Tool with query: {tool_call['args']['query']}")
                        tool_result=self.rag_agent_tool.func(self, tool_call['args']['query'])
                        logger.info(f"RAG Agent Tool result: {tool_result}")
                    #elif tool_call['name']=='workflow_over':
                    #    flag=True
                    #    break 
                    else:
                        tool_result = f"Error: Unknown tool {tool_call['name']}"
                    
                    tool_messages_to_add.append(
                        ToolMessage(content=str(tool_result), tool_call_id=tool_call['id'])
                    )
                
                history.extend(tool_messages_to_add)
            else:
                print('AI Message', '*'*50)
                print(ai_response.content, '\n\n\n')
                ai_message=AIMessage(content=ai_response.content)
                response=ai_response.content
                history.append(ai_message)
                break
            if(flag):
                break

        # print("\n\nFinal Response: \n\n", response)
        return response










