
from langchain_core.tools import tool 

from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from langchain_openai import ChatOpenAI
from langchain_core.messages import AIMessage, HumanMessage, ToolMessage, SystemMessage
from app.core.config import openai_api_key, supabase_anon_key, supabase_url, temp_token
from app.services.embedding_service import EmbeddingService
import logging
import requests
logger = logging.getLogger(__name__)

embedding_service = EmbeddingService(model="text-embedding-3-small")

class RAGAgent():
    '''
    class for the RAG agent
    '''

    def __init__(self, supabase_url:str , supabase_anon_key: str , token: str, top_k:int=3):
        self.supabase_url=supabase_url
        self.supabase_anon_key=supabase_anon_key
        self.token=token
        self.top_k=top_k

        self.rag_agent_prompt="""
        You are a enterprise RAG agent. You have to make sure extract all the possible information and answer the user's query.
        You have got access to retriever tool which will bring you chunks from the uploaded documents.
        Try with different queries to make sure you are able to get all the information.
        Reviewed the retrieved chunks, see what's missing and call the retriever tool with a different query accordingly
        Once you are sure no more context can be retrieved, finally generate your answer using those chunks.
        Also return the sources you used as file names.

        """
    
    @tool
    def retrieval_tool(self, query: str) -> List[Dict]:
            """
            Retrieve most relevant chunks using vector similarity search.

            Args:
                query: the natural language query to search for

            Returns:
                List of chunks with similarity scores and metadata
            """
            query_embedding = embedding_service.embed_query(query)

            url = f"{self.supabase_url}/rest/v1/rpc/match_chunks"
            headers = {
                "apikey": self.supabase_anon_key,
                "Authorization": f"Bearer {self.token}",
                "Content-Type": "application/json"
            }

            payload = {
                "query_embedding": query_embedding,
                #"match_threshold": 1 - similarity_threshold,  
                "match_count": self.top_k
            }


            try:
                #logger.info(f"Calling match_chunks RPC with top_k={top_k}, user_id={user_id}")
                resp = requests.post(url, json=payload, headers=headers)

                
                if resp.status_code != 200:
                    logger.error(f"RPC error response: {resp.text}")

                resp.raise_for_status()
                chunks = resp.json()


                return chunks
            except Exception as e: 
                logger.error(f"Failed to retrieve chunks: {e}")
                raise Exception(f"Failed to retrieve chunks: {str(e)}")
    
    @tool
    def workflow_over():
        """
        dead state function
        this tool is to be called when the agent has given its final response and wants to quit
        """
        print("appel a day keeps doctor away")


    def __call__(self,query:str)->str:
        '''
         Takes in the query for rag search
         Returns content with sources used
        '''
        model=ChatOpenAI(model="gpt-4o")
        model_with_tools=model.bind_tools([self.retrieval_tool, self.workflow_over])
        sys_message=SystemMessage(content=self.rag_agent_prompt)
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
                    if tool_call['name'] == 'retrieval_tool':

                        tool_result=self.retrieval_tool.func(self, tool_call['args']['query'])
                        
                        #print(tool_result,'\n\n\n')
                    
                    elif tool_call['name']=='workflow_over':
                        flag=True
                        break 
                    else:
                        tool_result = f"Error: Unknown tool {tool_call['name']}"
                    
                    tool_messages_to_add.append(
                        ToolMessage(content=str(tool_result), tool_call_id=tool_call['id'])
                    )
                
                history.extend(tool_messages_to_add)
            else:
                #print('AI Message', '*'*50)
                #print(ai_response.content, '\n\n\n')
                ai_message=AIMessage(content=ai_response.content)
                response=ai_response.content
                history.append(ai_message)
                break  # Exit loop when model gives final response without tool calls
            if(flag):
                break

       # print("\n\nFinal Response: \n\n", response)
        return response

             







