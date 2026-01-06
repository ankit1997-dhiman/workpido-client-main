import { createContext, useContext, useState } from "react";

// ✅ export the context
export const OrderContext = createContext(null);

export const OrderProvider = ({ children }) => {
  const [orderData, setOrderData] = useState(null);

  const createOrder = (data) => {
    setOrderData(data);
  };

  const clearOrder = () => {
    setOrderData(null);
  };

  return (
    <OrderContext.Provider
      value={{
        orderData,
        createOrder,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

// optional but recommended hook
export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrder must be used inside OrderProvider");
  }
  return context;
};
