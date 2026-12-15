import type {MenuLink, MenuLinkWithIcon} from "~/types/menuLink.ts";

import SearchIcon from "~/components/icons/SearchIcon.vue";
import FavoritesIcon from "~/components/icons/FavoritesIcon.vue";
import CartIcon from "~/components/icons/CartIcon.vue";

export const headerMenuLinks: MenuLink[] = [
    {
        id: 1,
        label: 'New arrivals',
        href: '/products',
    },
    {
        id: 2,
        label: 'Men',
        href: '#',
    },
    {
        id: 3,
        label: 'Women',
        href: '#',
    },
    {
        id: 4,
        label: 'Kids',
        href: '/',
    },
    {
        id: 5,
        label: 'Collection',
        href: '/',
    },
]

export const headerActionLinks: MenuLinkWithIcon[] = [
    {
        id: 1,
        icon: SearchIcon,
        href: '/search',
        isAuthRequired: false,
        title: 'Search',
    },
    {
        id: 2,
        icon: FavoritesIcon,
        href: '/favorites',
        isAuthRequired: true,
        title: 'Favorites',
    },
    {
        id: 3,
        icon: CartIcon,
        href: '/cart',
        isAuthRequired: true,
        title: 'Cart',
    },
]