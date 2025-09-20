import {useState} from "react";
import "./searchbar.css";
import {products} from "../../utils/products";

const Searchbar = ({ setFilterList }) => {
    const [searchWord, setSearchWord] = useState(null);

    const handleChange = (input) => {
        setSearchWord(input.target.value);
        setFilterList(
            products.filter((item) =>
            item.productName?.toLowerCase().includes(searchWord?.toLowerCase())
            )
        );
    };
    return(
        <div className="search-container">
            <input type="text" placeholder="Search..." onChange={handleChange} />
            <ion-icon name="search-outline" className=
            'search-icon'></ion-icon>
        </div>
    );
};

export default Searchbar;