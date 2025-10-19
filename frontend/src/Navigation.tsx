import { Redirect, Route, Switch } from "wouter";
import { AuthPage } from "@/screens/AuthPage";
import { MainScreen } from "@/screens/MainScreen";
import { useToken } from "@/services/TokenContext";
import { Dashboard } from "./screens/Dashboard";
import {OrderPage} from "@/screens/OrderPage.tsx";
import {UserPage} from "@/screens/UserPage.tsx";

export const Navigation = () => {
  const [tokenState] = useToken();
  switch (tokenState.state) {
    case "LOGGED_IN":
    case "REFRESHING":
      return (
          <Switch>
              <Route path="/dashboard">
                  <Dashboard />
              </Route>
              <Route path="/order">
                  <OrderPage />
              </Route>
              <Route path="/user">
                  <UserPage />
              </Route>
              <Route path="/">
                  <MainScreen />
              </Route>
              <Route>
                  <Redirect href="/" />
              </Route>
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
