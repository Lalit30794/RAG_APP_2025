import llm from '../Ai/oppenAIllm.js';





export const invokeLLM = async (req, res) => {
const prompt = req.body.query;
llm.invoke(prompt)
  .then(response => {
    // Extract the content safely
    const content = response?.content || "No response content";
    
    res.status(200).json({
      message: 'LLM invoked successfully',
      response: content
    });
  })
  .catch(error => {
    console.error('LLM invoke error:', error);
    res.status(500).json({
      message: 'LLM invocation failed',
      error: error.message || error
    });
  });


}