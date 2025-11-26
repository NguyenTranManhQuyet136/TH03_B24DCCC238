import React from 'react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

interface Props {
    product: Product;
    onDelete: (id: number) => void;
}

const ProductCard: React.FC<Props> = ({ product, onDelete }) => {
    const navigate = useNavigate();

    const handleDelete = () => {
        if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
            onDelete(product.id);
        }
    };

    return (
        <div className="product-card">
            <h3>{product.ten}</h3>
            <p>Danh mục: {product.danhMuc}</p>
            <p>Giá: {product.gia.toLocaleString()} VND</p>
            <p>Số lượng: {product.soLuong}</p>
            <div className="actions">
                <button onClick={() => navigate(`/products/${product.id}`)}>Chi tiết</button>
                <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
                <button onClick={handleDelete} className="delete-btn">Xóa</button>
            </div>
        </div>
    );
};

export default ProductCard;
