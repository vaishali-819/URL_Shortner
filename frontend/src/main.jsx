// import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routing/routeTree.js";
import store from "./store/store.js";
import { Provider } from "react-redux";

// const routerTree =  rootRoute.addChildren([indexRoute, aboutRoute])

// Create a client
const queryClient = new QueryClient();
export { queryClient };
const router = createRouter({ 
  routeTree, 
  context: { 
    queryClient,
    store 
  } 
});

createRoot(document.getElementById("root")).render(
  // Provide the client to your App
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      {/* <App /> */}
      <RouterProvider router={router} />
    </QueryClientProvider>
  </Provider>
);
