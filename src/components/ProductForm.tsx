import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { Product } from '../types';

const ProductForm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const context = useContext(ProductContext);

    const [formData, setFormData] = useState<Omit<Product, 'id'>>({
        ten: '',
        danhMuc: '',
        gia: 0,
        soLuong: 0,
        moTa: '',
    });
    const [error, setError] = useState('');

    useEffect(() => {
        if (id && context) {
            const product = context.products.find((p) => p.id === Number(id));
            if (product) {
                setFormData({
                    ten: product.ten,
                    danhMuc: product.danhMuc,
                    gia: product.gia,
                    soLuong: product.soLuong,
                    moTa: product.moTa,
                });
            }
        }
    }, [id, context]);

    if (!context) return <div>Loading...</div>;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (formData.ten.length < 3) {
            setError('Tên sản phẩm phải có ít nhất 3 ký tự');
            return;
        }
        if (formData.gia <= 0) {
            setError('Giá phải là số dương');
            return;
        }
        if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
            setError('Số lượng phải là số nguyên dương');
            return;
        }
        if (!formData.danhMuc) {
            setError('Vui lòng chọn danh mục');
            return;
        }

        if (id) {
            context.updateProduct({ ...formData, id: Number(id) });
        } else {
            context.addProduct({ ...formData, id: Date.now() });
        }
        navigate('/');
    };

    return (
        <div className="product-form">
            <h2>{id ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Tên sản phẩm:</label>
                    <input
                        type="text"
                        value={formData.ten}
                        onChange={(e) => setFormData({ ...formData, ten: e.target.value })}
                    />
                </div>
                <div>
                    <label>Danh mục:</label>
                    <select
                        value={formData.danhMuc}
                        onChange={(e) => setFormData({ ...formData, danhMuc: e.target.value })}
                    >
                        <option value="">Chọn danh mục</option>
                        <option value="Điện tử">Điện tử</option>
                        <option value="Quần áo">Quần áo</option>
                        <option value="Đồ ăn">Đồ ăn</option>
                        <option value="Sách">Sách</option>
                        <option value="Khác">Khác</option>
                    </select>
                </div>
                <div>
                    <label>Giá:</label>
                    <input
                        type="number"
                        value={formData.gia}
                        onChange={(e) => setFormData({ ...formData, gia: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label>Số lượng:</label>
                    <input
                        type="number"
                        value={formData.soLuong}
                        onChange={(e) => setFormData({ ...formData, soLuong: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label>Mô tả:</label>
                    <textarea
                        value={formData.moTa}
                        onChange={(e) => setFormData({ ...formData, moTa: e.target.value })}
                    />
                </div>
                <button type="submit">Lưu</button>
                <button type="button" onClick={() => navigate('/')}>Hủy</button>
            </form>
        </div>
    );
};

export default ProductForm;
