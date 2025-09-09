// import React from 'react'
// import { LuSearch } from 'react-icons/lu'
// import SearchProductCard from './searchProductCard';


// const Search = () => {
//     const [search, setSearch] = React.useState('');
//     const [searchResult, setSearchResult] = React.useState(null);
//     const handleSearch = (e) => {
//         setSearch(e.target.value);
//     }

//     if (search.length > 3) {
//         fetch(`https://dummyjson.com/products/search?q=${search}`)
//             .then(res => res.json())
//             .then(data => {
//                 setSearchResult(data);
//             })
//     }
//     return (
//         <>
//             <button className='cursor-pointer'>
//                 <LuSearch />
//             </button>


//             <div className="searchbox fixed inset-0 backdrop-blur-[4px] z-10 ">
//                 <div className="searchArea mt-15 ml-25 p-6
//                 bg-white/60 max-w-2xl border-b outline-0 border-gray-400 focus:border-green-600">
//                     <input type="search"
//                         onChange={(e) => handleSearch(e)}
//                         className=' w-full text-2xl outline-0 font-medium'
//                         placeholder=" Search..." />
//                 </div>

//                 {
//                     search.length > 3 && (
//                     <div className="searchResult grid lg:grid-cols-3">
//                             {searchResult?.products.length > 0
//                                 ? searchResult?.products.map((product) => (
//                                     <SearchProductCard product={product} />
//                                 ))
//                             : "No products found!"}
//                         </div>
//                 )}
            
            
//             </div>
//         </>
//     )
// }

// export default Search

import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import SearchProductCard from "./SearchProductCard";
import { IoClose } from "react-icons/io5";
import SearchLabel from "./SearchLabel";

const Search = () => {
    const [search, setSearch] = useState("");
    const [searchResult, setSearchResult] = useState(null);
    const handleSearch = (e) => {
        setSearch(e.target.value);

        if (search.length > 2) {
            fetch(`https://dummyjson.com/products/search?q=${search}`)
                .then((res) => res.json())
                .then((data) => setSearchResult(data));
        }
    };
    const [open, setOpen] = useState(false); 
    const handleClose = () => {
        setOpen(!open);
        setSearchResult(null);
        setSearch("");
    };
   
    return (
        <>
            {/* Search Button */}
            <button
                onClick={() => setOpen(true)}
                className="cursor-pointer text-2xl lg:text-3xl">
                <IoSearchOutline />
            </button>

            <div
                className={`searchArea fixed inset-0 h-screen overflow-auto bg-gray-scale-white/65 backdrop-blur-[4px] z-10 lg:p-15 p-10 transition-all duration-500 ${!open
                        ? "translate-y-[100%] opacity-0 invisible"
                        : "translate-y-[0%] opacity-100 visible"
                    }`}
            >
                {/* Close Button */}
                <button
                    onClick={()=> handleClose()}
                    className="absolute lg:top-6 top-2 lg:right-6 right-2 lg:text-3xl text-2xl text-gray-scale-gray-600 w-10 h-10 leading-10 place-items-center rounded-full hover:text-branding-success hover:bg-branding-success/20 cursor-pointer"
                >
                    <IoClose />
                </button>

                {/* Search Box */}
                <div className={`searchBox bg-white p-4 lg:p-5 lg:ps-8 ps-6 rounded-full shadow-lg lg:max-w-xl max-w-lg mx-auto flex `}>

                    <div className='flex items-center justify-center'>
                    <SearchLabel />
                    </div>
                    
                    <input
                        value={search}
                        onChange={(e) => handleSearch(e)}
                        className={`outline-0 w-full lg:px-6 px-5 font-normal lg:text-xl text-lg `}
                        type="search"
                        placeholder= "Find your favorite products..."
                    />
                </div>

                {/* Search Results */}

                {search.length > 3 && (
                    <div className="results grid lg:grid-cols-3 md:grid-cols-2 mt-8 gap-3">
                        {searchResult?.products.length > 0
                            ? searchResult.products.map((product) => (
                                <SearchProductCard key={product.id} product={product} />
                            ))
                            : <div className="text-center col-span-4 mt-30 text-gray-700 ">
                                Looks like there are no results for that...
                            </div>}
                    </div>
                )}
            </div>
        </>
    );
};

export default Search;
