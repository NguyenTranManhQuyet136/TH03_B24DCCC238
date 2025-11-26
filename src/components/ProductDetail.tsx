import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const context = useContext(ProductContext);

    if (!context) return <div>Loading...</div>;

    const product = context.products.find((p) => p.id === Number(id));

    if (!product) return <div>Sản phẩm không tồn tại</div>;

    return (
        <div className="product-detail">
            <h2>Chi tiết sản phẩm</h2>
            <p><strong>ID:</strong> {product.id}</p>
            <p><strong>Tên:</strong> {product.ten}</p>
            <p><strong>Danh mục:</strong> {product.danhMuc}</p>
            <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
            <p><strong>Số lượng:</strong> {product.soLuong}</p>
            <p><strong>Mô tả:</strong> {product.moTa}</p>
            <button onClick={() => navigate('/')}>Quay lại</button>
        </div>
    );
};

export default ProductDetail;
