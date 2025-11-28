// import { QueryClient } from "@tanstack/react-query";
import { login } from "../store/slice/authSlice.js";
// import store from "../store/store";
import { redirect } from "@tanstack/react-router";
import { getCurrentUser } from "../api/user.api";
// import store from "../store/store.js";

export const checkAuth = async ({ context }) => {
  // const store = context.store;
  // const queryClient = context.queryClient;

  // const user = queryClient.getQueryData(['currentUser'])
  // if(user){
  //     store.dispatch(login(user))
  //     return true
  // }

  // console.log(context)
  // const auth = store.getState().auth;
  // if(!auth.isAuthenticated){
  //     throw redirect({to: "/auth"});
  // }

  try {
    const { queryClient, store } = context;
    const user = await queryClient.ensureQueryData({
      queryKey: ["currentUser"],
      queryFn: getCurrentUser,
    });
    if (!user) return false;
    store.dispatch(login(user));
    const { isAuthenticated } = store.getState().auth;
    if (!isAuthenticated) return false;
    return true;
  } catch (error) {
    console.log(error);
    return redirect({to: "/auth",})
  }
};
