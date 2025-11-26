import React, { useContext, useState, useMemo } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductCard from './ProductCard';
import SearchBar from './SearchBar';
import Filter from './Filter';
import Pagination from './Pagination';
import { useNavigate } from 'react-router-dom';

const ITEMS_PER_PAGE = 6;

const ProductList: React.FC = () => {
    const context = useContext(ProductContext);
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const { products, deleteProduct } = context || { products: [], deleteProduct: () => { } };

    const filteredProducts = useMemo(() => {
        if (!context) return [];
        return products.filter((product) => {
            const matchesSearch = product.ten.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = category ? product.danhMuc === category : true;
            const matchesMinPrice = minPrice ? product.gia >= Number(minPrice) : true;
            const matchesMaxPrice = maxPrice ? product.gia <= Number(maxPrice) : true;
            return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        });
    }, [products, searchTerm, category, minPrice, maxPrice, context]);

    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const currentProducts = filteredProducts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    if (!context) return <div>Loading...</div>;

    return (
        <div className="product-list-page">
            <h1>Danh sách sản phẩm</h1>
            <button onClick={() => navigate('/add')} className="add-btn">Thêm sản phẩm mới</button>

            <div className="controls">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <Filter
                    category={category}
                    setCategory={setCategory}
                    minPrice={minPrice}
                    setMinPrice={setMinPrice}
                    maxPrice={maxPrice}
                    setMaxPrice={setMaxPrice}
                />
            </div>

            <div className="product-grid">
                {currentProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onDelete={deleteProduct} />
                ))}
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
};

export default ProductList;
