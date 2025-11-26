export interface Product {
    id: number;
    ten: string;
    danhMuc: string;
    gia: number;
    soLuong: number;
    moTa: string;
}

export type ProductContextType = {
    products: Product[];
    addProduct: (product: Product) => void;
    updateProduct: (product: Product) => void;
    deleteProduct: (id: number) => void;
};

export type Action =
    | { type: 'ADD_PRODUCT'; payload: Product }
    | { type: 'UPDATE_PRODUCT'; payload: Product }
    | { type: 'DELETE_PRODUCT'; payload: number };
