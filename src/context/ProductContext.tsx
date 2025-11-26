import React, { createContext, useReducer, ReactNode } from 'react';
import { Product, ProductContextType, Action } from '../types';

const initialProducts: Product[] = [
    { id: 1, ten: 'iPhone 15 Pro', danhMuc: 'Điện tử', gia: 25000000, soLuong: 10, moTa: 'Điện thoại cao cấp' },
    { id: 2, ten: 'Áo Thun Nam', danhMuc: 'Quần áo', gia: 150000, soLuong: 50, moTa: 'Áo thun cotton' },
    { id: 3, ten: 'Bánh Pizza', danhMuc: 'Đồ ăn', gia: 120000, soLuong: 20, moTa: 'Pizza hải sản' },
    { id: 4, ten: 'Đắc Nhân Tâm', danhMuc: 'Sách', gia: 80000, soLuong: 100, moTa: 'Sách kỹ năng sống' },
    { id: 5, ten: 'Tai nghe Sony', danhMuc: 'Điện tử', gia: 2000000, soLuong: 15, moTa: 'Tai nghe chống ồn' },
    { id: 6, ten: 'Quần Jean', danhMuc: 'Quần áo', gia: 450000, soLuong: 30, moTa: 'Quần jean thời trang' },
    { id: 7, ten: 'Gà Rán', danhMuc: 'Đồ ăn', gia: 35000, soLuong: 50, moTa: 'Gà rán giòn tan' },
    { id: 8, ten: 'Nhà Giả Kim', danhMuc: 'Sách', gia: 75000, soLuong: 80, moTa: 'Tiểu thuyết kinh điển' },
    { id: 9, ten: 'Laptop Dell', danhMuc: 'Điện tử', gia: 18000000, soLuong: 5, moTa: 'Laptop văn phòng' },
    { id: 10, ten: 'Váy Hoa', danhMuc: 'Quần áo', gia: 250000, soLuong: 25, moTa: 'Váy hoa mùa hè' },
    { id: 11, ten: 'Trà Sữa', danhMuc: 'Đồ ăn', gia: 50000, soLuong: 100, moTa: 'Trà sữa trân châu' },
    { id: 12, ten: 'Harry Potter', danhMuc: 'Sách', gia: 200000, soLuong: 40, moTa: 'Bộ truyện phép thuật' },
];

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

const productReducer = (state: Product[], action: Action): Product[] => {
    switch (action.type) {
        case 'ADD_PRODUCT':
            return [...state, action.payload];
        case 'UPDATE_PRODUCT':
            return state.map((p) => (p.id === action.payload.id ? action.payload : p));
        case 'DELETE_PRODUCT':
            return state.filter((p) => p.id !== action.payload);
        default:
            return state;
    }
};

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [products, dispatch] = useReducer(productReducer, initialProducts);

    const addProduct = (product: Product) => dispatch({ type: 'ADD_PRODUCT', payload: product });
    const updateProduct = (product: Product) => dispatch({ type: 'UPDATE_PRODUCT', payload: product });
    const deleteProduct = (id: number) => dispatch({ type: 'DELETE_PRODUCT', payload: id });

    return (
        <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
};
