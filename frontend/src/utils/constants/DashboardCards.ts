import {USER_ROLES, UserRoleKey} from './UserRoles';
import products from '../../media/pictures/dashboard/products.jpg';
import ingredients from '../../media/pictures/dashboard/ingredients.jpg';
import employees from '../../media/pictures/dashboard/employees.jpg';
import promotions from '../../media/pictures/dashboard/promotions.jpg';
import combs from '../../media/pictures/dashboard/combs.jpg';
import orders from '../../media/pictures/dashboard/orders.jpeg';

export const DASHBOARD_CARDS = [
    {
        label: 'Gestionar Productos',
        route: '/products',
        roles: [USER_ROLES.ADMIN.key as UserRoleKey],
        image: products
    },
    {
        label: 'Gestionar Ingredientes',
        route: '/ingredients',
        roles: [USER_ROLES.CHEF.key as UserRoleKey, USER_ROLES.ADMIN.key as UserRoleKey],
        image: ingredients
    },
    {
        label: 'Gestionar Empleados',
        route: '/employees',
        roles: [USER_ROLES.ADMIN.key as UserRoleKey],
        image: employees
    },
    {
        label: 'Gestionar Promociones',
        route: '/sales',
        roles: [USER_ROLES.ADMIN.key as UserRoleKey],
        image: promotions
    },
    {
        label: 'Gestionar Combos',
        route: '/combs',
        roles: [USER_ROLES.ADMIN.key as UserRoleKey],
        image: combs
    },
    {
        label: 'Gestionar Pedidos',
        route: '/gestorOrders',
        roles: [USER_ROLES.CHEF.key as UserRoleKey, USER_ROLES.ADMIN.key as UserRoleKey],
        image: orders
    },
] as const;