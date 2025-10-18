import { Redirect, Route, Switch } from "wouter";

import { BrandCreateScreen } from "@/screens/BrandCreateScreen";
import { BrandDetailScreen } from "@/screens/BrandDetailScreen";
import { BrandListScreen } from "@/screens/BrandListScreen";
import { AuthPage } from "@/screens/AuthPage";
import { MainScreen } from "@/screens/MainScreen";
import { useToken } from "@/services/TokenContext";

export const Navigation = () => {
  const [tokenState] = useToken();
  switch (tokenState.state) {
    case "LOGGED_IN":
    case "REFRESHING":
      return (
        <Switch>
          <Route path="/brands">
            <BrandListScreen />
          </Route>
          <Route path="/brands/new">
            <BrandCreateScreen />
          </Route>
          <Route path="/brands/:id">{({ id }) => <BrandDetailScreen id={id} />}</Route>
          <Route path="/">
            <MainScreen />
          </Route>
          <Route>
            <Redirect href="/" />
          </Route>
          {/*<Route path="/dashboard">*/}
          {/*    <Dashboard />*/}
          {/*</Route>*/}
          {/*<Route path="/my-user">*/}
          {/*    <MyUser />*/}
          {/*</Route>*/}
          {/*<Route path="/my-order">*/}
          {/*    <MyOrder />*/}
          {/*</Route>*/}
        </Switch>
      );
    case "LOGGED_OUT":
      return (
        <Switch>
          <Route path="/auth">
            <AuthPage />
          </Route>
          <Route>
            <Redirect href="/auth" />
          </Route>
        </Switch>
      );
    default:
      // Make the compiler check this is unreachable
      return tokenState satisfies never;
  }
};
