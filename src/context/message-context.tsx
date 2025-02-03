import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { App as AntdApp } from "antd";

type MessageContextType = {
  showMessage: (msg: string, type?: "success" | "error" | "warning" | "info") => void;
};

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider = ({ children }: { children: ReactNode }) => {
  const { message } = AntdApp.useApp();
  const [messageInstance, setMessageInstance] = useState<typeof message>();

  useEffect(() => {
    setMessageInstance(message);
  }, [message]);

  const showMessage = (msg: string, type: "success" | "error" | "warning" | "info" = "info") => {
    if (messageInstance) {
      messageInstance[type](msg);
    }
  };

  return (
    <MessageContext.Provider value={{ showMessage }}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessage = (): MessageContextType => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error("useMessage must be used within a MessageProvider");
  }
  return context;
};
