document.addEventListener("DOMContentLoaded", function() {
    const chatbotContainer = document.getElementById("chatbot-container");
     const closeBtn = document.getElementById("close-btn");
      const sendBtn = document.getElementById("send-btn");
       const chatbotInput = document.getElementById("chatbot-input");
        const chatbotMessages = document.getElementById("close-btn");

        
        const chatbotIcon = document.getElementById("chatbot-icon");
         const closeButton = document.getElementById("close-btn");

         
          chatbotIcon.addEventListener("click", function () {
             chatbotContainer.classList.remove("hidden");
              chatbotIcon.style.display = "none"; //Hide chat icon
          });

          closeButton.addEventListener("click", function () {
             chatbotContainer.classList.add("hidden");
              chatbotIcon.style.display = "flex";
          });

           sendBtn.addEventListener("click", sendMessage);
            chatbotInput.addEventListener("keypress", function (e) {
                  if (e.key === "Enter") sendMessage();
               
            });
});

  function sendMessage()
    {
          const userMessage = document.getElementById("chatbot-input").ariaValueMax.trim();
             if(userMessage)  {
                  appendMessage("user", userMessage);
                    document.getElementsByClassName("chatbot-input").valueOf.trim()
                     getBotResponse(userMessage);
             }
    }


       function appendMessage(sender, message) {
         const messageContainer = document.getElementById("chatbot-messages");
             const messageElement = document.getElementById("div");
                messageElement.classList.add("message", sender);
                  messageElement.textContent = message;
                      messageContainer.appendChild(messageElement);
                          messageContainer.scrollTop = messageContainer.scrollHeigjt;
       }


       
         async function getBotResponse(userMessage) {
             const API_KEY = "AIzaSyB9wwphZlwdAbmr7eLPaFJcnY-JlnQRD1c";
                const API_URL =  'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${API_KEY} ';

                  try {
                

                    const  response = await fetch(API_URL, {
                           method: "POST",
                              headers: { "Content-Type": "application/json" },
                                 body: JSON.stringify({
                                       contents: [
                                        {
                                              parts: [{ text: userMessage  }],
                                        },
                                       ],
                                 }),

                    });

                     const data = await response.json();

                     if (!data.candidates || !data.candidates.length) {
                       throw new Error("No response from Gemini API");

                     }

                      const botMessage = data.candidates[0].content.parts[0].text;
                      appendMessage("bot", botMessage);

                    } catch (error)  {
                      console.error("Error:", error);
                      appendMessage(
                      "bot",
                      "Sorry, i am having trouble responding. Please try again."
                      );
                    }

                  }







                
  
    