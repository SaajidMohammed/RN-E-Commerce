export interface Product{
    id: string;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: number;
    reviews: number;
}

export interface User{
    id:string;
    fullName: string;
    email:string;
    password?:string;
    avatar:string;
}

export interface CartItem extends Product{
    quantity:number;
}