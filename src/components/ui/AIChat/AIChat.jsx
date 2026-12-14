import { useEffect, useRef, useState } from "react";
import "./aiChat.scss";
import { UilComment, UilCompressAlt, UilMessage, UilDatabase, UilUser } from "@iconscout/react-unicons";
import CustomChips from "../../common-comps/CustomChips/CustomChips";
import clsx from "clsx";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Spinner from "../../common-comps/Spinner/Spinner";


const AIChat = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // track the live agent status label shown while tools are executing
  const [agentStatus, setAgentStatus] = useState("Thinking...");

  const inputRef = useRef(null);
  const msgContainerRef = useRef(null);

  // set the focus to text area when expanded
  useEffect(() => {
    if (isExpanded) {
      inputRef?.current?.focus({ preventScroll: true });
    }
  }, [isExpanded]);

  // auto-scroll to the latest message whenever messages update or stream
  useEffect(() => {
    if (msgContainerRef?.current) {
      msgContainerRef.current.scrollTop = msgContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const questions = [
    { key: 1, question: "Tell me about your experience." },
    { key: 2, question: "What technologies do you use?" },
    { key: 3, question: "Tell me about your projects." },
    { key: 4, question: "Show me your latest GitHub repos." },
  ];

  // function to handle onclick on questions chips
  const handleQuestionClick = (item) => {
    setInputValue(item?.question);
  };

  // onchange function for textarea
  const handleInputChange = (e) => {
    setInputValue(e?.target?.value);
  };

  // submit message via Enter key while allowing Shift+Enter for newlines
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessages();
    }
  };

  // function to send messages and stream ai response
  const handleSendMessages = async (textMsg) => {
    const recentHistory = messages
      ?.filter((msg) => msg.content && msg.content.trim() !== "")
      ?.slice(-6)
      ?.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

    const text = typeof textMsg === "string" ? textMsg : inputValue;

    // prevent submission if input is empty or request is already running
    if (!text.trim() || isLoading) return;

    setInputValue("");
    setIsLoading(true);
    setAgentStatus("Thinking...");
    if (!isExpanded) {
      setIsExpanded(true);
    }

    // append msg text and initialize an empty assistant slot for streaming
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
      { role: "assistant", content: "" },
    ]);

    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: recentHistory,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to connect.");
      }

      // initialize reader and decoder to consume the binary stream
      const reader = response?.body?.getReader();
      const decoder = new TextDecoder();
      let streamOutput = "";

      // buffer incomplete NDJSON lines across chunk boundaries
      let buffer = "";

      // continuously read streaming chunks until transmission completes
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        // decode incoming bytes and split into complete newline-delimited JSON lines
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");

        // keep the last potential incomplete line in the buffer for next chunk
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;

          try {
            const event = JSON.parse(line);

            // update the live status indicator when tool starts running
            if (event.type === "status") {
              setAgentStatus(event.content);
            }

            // append streamed text tokens to the active assistant message
            if (event.type === "text") {
              streamOutput += event.content;
              setMessages((prev) => {
                const updated = [...prev];
                updated[updated?.length - 1] = {
                  role: "assistant",
                  content: streamOutput,
                }
                return updated;
              });
            }
          }
          catch (parseError) {
            console.error("Failed to parse stream event:", parseError);
          }
        }
      }
    }
    catch (error) {
      console.log("Error in processing the request : ", error);

      // display user-facing fallback error message
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: "Sorry, I couldn't process that right now. Please try again.",
        };
        return updated;
      });
    }
    finally {
      setIsLoading(false);
      setAgentStatus("Thinking...");
    }
  };

  return (
    <div id="ai-chat" className="ai-chat-container">
      {
        !isExpanded ?
          // Chat Collapsed Section
          <div className="chat-collapsed">
            <div className="wrapper" onClick={() => setIsExpanded(true)}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <UilComment size="22" className="chat-icon" />
                <p className="desc-text">Ask me anything about my work, experience, or background...</p>
              </div>
              <CustomChips className="tag" data="Chat" />
            </div>
          </div>
          :
          // Chat Expanded Section
          <div className="chat-expanded">
            <div className="wrapper">
              {/* Heading section */}
              <div className="heading">
                <div className="left">
                  <div className="chat-icon">
                    <UilComment size="20" className="icon" />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.18rem" }}>
                    <p className="title">Chat with me</p>
                    <p className="subtitle">Ask about my experience</p>
                  </div>
                </div>
                <div className="right" onClick={() => setIsExpanded(false)}>
                  <UilCompressAlt size="22" className="collapse-icon" />
                </div>
              </div>

              {/* Main Message section */}
              <div className="messages">
                {
                  messages?.length === 0 ?
                    // No Messages section
                    <div className="no-messages">
                      <CustomChips className="chat-icon" data={<UilComment size="28" className="icon" />} />

                      <div className="description">
                        <p>Hey there!</p>
                        <p>I'm here and ready to chat.</p>
                      </div>

                      <div className="pre-defined-ques">
                        {questions?.map((item) => {
                          return (
                            <div key={item?.key} onClick={() => handleQuestionClick(item)}>
                              <CustomChips
                                className="question"
                                data={item?.question}
                              />
                            </div>
                          )
                        })
                        }
                      </div>
                    </div>
                    :
                    // Messages List section
                    <div className="messages-list" ref={msgContainerRef}>
                      {messages?.map((msg, index) => (
                        <div key={index} className={clsx("message-item", msg.role)}>
                          {/* ai message ke left me avatar */}
                          {msg.role === "assistant" && (
                            <div className="avatar ai-avatar">
                              <UilDatabase size="17" className="icon" />
                            </div>
                          )}

                          {/* message bubble */}
                          <div className="bubble">
                            {msg.role === "assistant" ?
                              msg.content ?
                                <ReactMarkdown
                                  remarkPlugins={[remarkGfm]}
                                  components={{
                                    a: ({ href, children }) => (
                                      <a href={href} target="_blank" rel="noopener noreferrer">
                                        {children}
                                      </a>
                                    ),
                                  }}
                                >
                                  {msg.content}
                                </ReactMarkdown>
                                :
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                  <Spinner />
                                  <p style={{ fontSize: "0.9rem" }}>{agentStatus}</p>
                                </div>
                              :
                              <p>{msg.content}</p>
                            }
                          </div>

                          {/* user message ke right me avatar */}
                          {msg.role === "user" && (
                            <div className="avatar user-avatar">
                              <UilUser size="17" className="icon" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                }
              </div>

              {/* Input Textarea section */}
              <div className="input">
                <div className="input-box">
                  <textarea
                    ref={inputRef}
                    rows={2}
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                  />
                </div>
                <button
                  className={clsx("send-btn", (inputValue?.length === 0 || isLoading) && "disabled-btn")}
                  onClick={() => handleSendMessages()}
                >
                  <UilMessage size="20" className="send" />
                </button>
              </div>

            </div>
          </div>
      }
    </div>
  )
}

export default AIChat;
