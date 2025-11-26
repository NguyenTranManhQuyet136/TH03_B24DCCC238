import React from 'react';

interface Props {
    category: string;
    setCategory: (cat: string) => void;
    minPrice: string;
    setMinPrice: (price: string) => void;
    maxPrice: string;
    setMaxPrice: (price: string) => void;
}

const Filter: React.FC<Props> = ({ category, setCategory, minPrice, setMinPrice, maxPrice, setMaxPrice }) => {
    return (
        <div className="filter">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Tất cả danh mục</option>
                <option value="Điện tử">Điện tử</option>
                <option value="Quần áo">Quần áo</option>
                <option value="Đồ ăn">Đồ ăn</option>
                <option value="Sách">Sách</option>
                <option value="Khác">Khác</option>
            </select>
            <input
                type="number"
                placeholder="Giá thấp nhất"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
            />
            <input
                type="number"
                placeholder="Giá cao nhất"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
            />
        </div>
    );
};

export default Filter;
