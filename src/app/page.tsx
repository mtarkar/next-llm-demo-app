import { getResponse } from "@/utils/actions/getResponse";

const Page = async () => {
  
  const response = await getResponse();
  console.log(response);
  return (
    <div>
      <h1>Welcome to the DeepSeek Chat</h1>
      <p>Click the button below to get a response from the AI.</p>
    </div>
  )


}
export default Page; 