import { Redirect, Route, Switch } from "wouter";
import { AuthPage } from "@/screens/AuthPage";
import { MainScreen } from "@/screens/MainScreen";
import { useToken } from "@/services/TokenContext";
import { Dashboard } from "./screens/Dashboard";
import {OrderPage} from "@/screens/OrderPage.tsx";
import {UserPage} from "@/screens/UserPage.tsx";
import {ProductsPage} from "@/screens/ProductsPage.tsx";
import {IngredientsPage} from "@/screens/IngredientsPage.tsx";
import {EmployeesPage} from "@/screens/EmployeesPage.tsx";
import {PromotionsPage} from "@/screens/PromotionsPage.tsx";
import {CombosPage} from "@/screens/CombosPage.tsx";
import {OrdersGestorPage} from "@/screens/OrdersGestorPage.tsx";
import {ForgotPasswordPage} from "@/screens/ForgotPasswordPage.tsx";
import {ResetPasswordPage} from "@/screens/ResetPasswordPage.tsx";
import {ReadyOrdersPage} from "@/screens/ReadyOrdersPage";
import {VerifyEmailPage} from "@/screens/VerifyEmailPage.tsx";
import {RegistrationSuccessPage} from "@/screens/RegistrationSuccessPage.tsx";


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
                    <Route path="/products">
                        <ProductsPage />
                    </Route>
                    <Route path="/ingredients">
                        <IngredientsPage />
                    </Route>
                    <Route path="/employees">
                        <EmployeesPage />
                    </Route>
                    <Route path="/sales">
                        <PromotionsPage />
                    </Route>
                    <Route path="/combos">
                        <CombosPage />
                    </Route>
                    <Route path="/gestorOrders">
                        <OrdersGestorPage />
                    </Route>
                    <Route path="/">
                        <MainScreen />
                    </Route>
                    <Route path="/orders/ready">
                        <ReadyOrdersPage />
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
                    <Route path="/forgot-password">
                        <ForgotPasswordPage />
                    </Route>
                    <Route path="/reset-password">
                        <ResetPasswordPage />
                    </Route>
                    <Route path="/verify">
                        <VerifyEmailPage />
                    </Route>
                    <Route path="/registration-success">
                        <RegistrationSuccessPage />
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