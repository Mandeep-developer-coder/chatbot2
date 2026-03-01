"use client";

import { useState, useEffect } from "react";

type Message =
  | { role: "user"; content: string }
  | { role: "assistant"; content: string }
  | { role: "orders"; content: Order[] };

type Order = {
  orderId: string;
  items: {
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: string;
};

export default function Chat() {
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // 🔥 Save latest user intent in localStorage
  useEffect(() => {
    if (message.trim()) {
      localStorage.setItem("lastIntent", message);
    }
  }, [message]);

  const sendToBackend = async (text: string, orderId?: string) => {
    setLoading(true);

    const res = await fetch("http://localhost:3001/chat", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: text,
        orderId,
      }),
    });

    const data = await res.json();

    if (data.type === "order_list") {
      setMessages((prev) => [
        ...prev,
        { role: "orders", content: data.orders },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.message },
      ]);
    }

    setLoading(false);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg: Message = { role: "user", content: message };
    setMessages((prev) => [...prev, userMsg]);

    await sendToBackend(message, selectedOrder ?? undefined);

    setMessage("");
  };

  // 🔥 Order Select with LocalStorage (SAFE)
  const handleOrderSelect = async (order: Order) => {
    setSelectedOrder(order.orderId);

    let storedIntent = localStorage.getItem("lastIntent");
        
    if (!storedIntent) return; // null safety
const autoMessg = `${storedIntent} for ${order.orderId}`;
    const autoMessage: Message = {
      role: "user",
      content: autoMessg,
    };

    setMessages((prev) => [...prev, autoMessage]);

    await sendToBackend(autoMessg, order.orderId);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100 p-4">
      <div className="flex-1 overflow-y-auto space-y-3 bg-white p-4 rounded-lg shadow">

        {messages.map((msg, index) => {
          if (msg.role === "user") {
            return (
              <div key={index} className="text-right">
                <span className="bg-blue-500 text-white px-4 py-2 rounded-lg inline-block">
                  {msg.content}
                </span>
              </div>
            );
          }

          if (msg.role === "assistant") {
            return (
              <div key={index} className="text-left">
                <span className="bg-gray-200 px-4 py-2 rounded-lg inline-block">
                  {msg.content}
                </span>
              </div>
            );
          }

          if (msg.role === "orders") {
            return (
              <div key={index} className="text-left">
                <div className="bg-gray-200 p-3 rounded-lg">
                  <p className="font-semibold mb-2">Your Orders:</p>

                  {msg.content.map((order) => (
                    <div
                      key={order.orderId}
                      onClick={() => handleOrderSelect(order)}
                      className={`border p-2 rounded mb-2 bg-white cursor-pointer transition ${
                        selectedOrder === order.orderId
                          ? "border-blue-500 bg-blue-50"
                          : ""
                      }`}
                    >
                      <p><strong>ID:</strong> {order.orderId}</p>
                      <p><strong>Status:</strong> {order.status}</p>

                      <div className="mt-2">
                        {order.items.map((item, i) => (
                          <p key={i}>
                            {item.name} ({item.quantity} × ₹{item.price})
                          </p>
                        ))}
                      </div>

                      <p className="mt-2 font-semibold">
                        Total: ₹{order.totalAmount}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          return null;
        })}

        {loading && (
          <div className="text-left text-gray-500 text-sm">
            AI is typing...
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          className="flex-1 border p-2 rounded"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}

// "use client";

// import { useState } from "react";

// type Message =
//   | { role: "user"; content: string }
//   | { role: "assistant"; content: string }
//   | { role: "orders"; content: Order[] };

// type Order = {
//   orderId: string;
//   items: {
//     name: string;
//     price: number;
//     quantity: number;
//   }[];
//   totalAmount: number;
//   status: string;
// };

// export default function Chat() {
//   const [message, setMessage] = useState<string>("");
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);

//   // 🔥 Common API call function
//   const sendToBackend = async (text: string, orderId?: string) => {
//      localStorage.setItem('msg',text)
//     setLoading(true);
//     console.log("🔥 SENDING:", {
//   message: text,
//   orderId,
// });

//     const res = await fetch("http://localhost:3001/chat", {
//       method: "POST",
//       credentials: "include",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         message: text,
//         orderId,
//       }),
//     });

//     const data = await res.json();

//     if (data.type === "order_list") {
     
//       setMessages((prev) => [
//         ...prev,
//         { role: "orders", content: data.orders },
//       ]);
//     } else {
//       setMessages((prev) => [
//         ...prev,
//         { role: "assistant", content: data.message },
//       ]);
//     }

//     setLoading(false);
//   };

 
//   const sendMessage = async () => {
//     if (!message.trim()) return;

//     const userMsg: Message = { role: "user", content: message };
//     setMessages((prev) => [...prev, userMsg]);

//     await sendToBackend(message, selectedOrder || undefined);

//     setMessage("");
//   };

//   // 🔥 Order Click Auto Message
//   const handleOrderSelect = async (order: Order) => {
//  const msg=   localStorage.getItem("msg")
//     setSelectedOrder(order.orderId);

//     const autoMessage = msg;

//     // Show in chat
//     setMessages((prev) => [
//       ...prev,
//       { role: "user", content: msg },
//     ]);

//     await sendToBackend(msg, order.orderId);
//   };

//   return (
//     <div className="h-screen flex flex-col bg-gray-100 p-4">
//       <div className="flex-1 overflow-y-auto space-y-3 bg-white p-4 rounded-lg shadow">

//         {messages.map((msg, index) => {
//           if (msg.role === "user") {
//             return (
//               <div key={index} className="text-right">
//                 <span className="bg-blue-500 text-white px-4 py-2 rounded-lg inline-block">
//                   {msg.content}
//                 </span>
//               </div>
//             );
//           }

//           if (msg.role === "assistant") {
//             return (
//               <div key={index} className="text-left">
//                 <span className="bg-gray-200 px-4 py-2 rounded-lg inline-block">
//                   {msg.content}
//                 </span>
//               </div>
//             );
//           }

//           if (msg.role === "orders") {
//             return (
//               <div key={index} className="text-left">
//                 <div className="bg-gray-200 p-3 rounded-lg">
//                   <p className="font-semibold mb-2">Your Orders:</p>

//                   {msg.content.map((order) => (
//                     <div
//                       key={order.orderId}
//                       onClick={() => handleOrderSelect(order)}
//                       className={`border p-2 rounded mb-2 bg-white cursor-pointer transition ${
//                         selectedOrder === order.orderId
//                           ? "border-blue-500 bg-blue-50"
//                           : ""
//                       }`}
//                     >
//                       <p><strong>ID:</strong> {order.orderId}</p>
//                       <p><strong>Status:</strong> {order.status}</p>

//                       <div className="mt-2">
//                         {order.items.map((item, i) => (
//                           <p key={i}>
//                             {item.name} ({item.quantity} × ₹{item.price})
//                           </p>
//                         ))}
//                       </div>

//                       <p className="mt-2 font-semibold">
//                         Total: ₹{order.totalAmount}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             );
//           }

//           return null;
//         })}

//         {loading && (
//           <div className="text-left text-gray-500 text-sm">
//             AI is typing...
//           </div>
//         )}
//       </div>

//       <div className="mt-4 flex gap-2">
//         <input
//           type="text"
//           className="flex-1 border p-2 rounded"
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Type a message..."
//         />
//         <button
//           onClick={sendMessage}
//           className="bg-blue-500 text-white px-4 rounded"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }